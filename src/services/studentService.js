import { STUDENT_SELECT_FIELDS } from '../config/api'
import { apiRequest } from './apiClient'

/**
 * Normalizes a raw student object from the API into the exact shape used by the app,
 * discarding any unrelated user properties.
 */
export function normalizeStudent(rawStudent, { isLocal = false, clientId } = {}) {
  return {
    id: rawStudent.id ?? null,
    clientId: clientId ?? (isLocal ? crypto.randomUUID() : `api-${rawStudent.id}`),
    firstName: typeof rawStudent.firstName === 'string' ? rawStudent.firstName : '',
    lastName: typeof rawStudent.lastName === 'string' ? rawStudent.lastName : '',
    gender: typeof rawStudent.gender === 'string' ? rawStudent.gender : '',
    email: typeof rawStudent.email === 'string' ? rawStudent.email : '',
    image: typeof rawStudent.image === 'string' ? rawStudent.image : '',
    university: typeof rawStudent.university === 'string' ? rawStudent.university : '',
    isLocal,
  }
}

function buildStudentPayload(studentData) {
  return {
    firstName: studentData.firstName,
    lastName: studentData.lastName,
    gender: studentData.gender,
    email: studentData.email,
    university: studentData.university,
    image: studentData.image,
  }
}

/**
 * Fetches the full student collection from DummyJSON with only the required fields.
 * @param {AbortSignal} [signal]
 */
export async function getStudents(signal) {
  const params = new URLSearchParams({
    limit: '0',
    select: STUDENT_SELECT_FIELDS.join(','),
  })

  const data = await apiRequest(`/users?${params.toString()}`, { signal })

  if (!data || !Array.isArray(data.users)) {
    throw new Error('Unexpected response format when loading students.')
  }

  return {
    students: data.users.map((user) => normalizeStudent(user, { isLocal: false })),
    total: typeof data.total === 'number' ? data.total : data.users.length,
  }
}

/**
 * Sends a simulated creation request to DummyJSON.
 * @param {object} studentData
 */
export async function createStudent(studentData) {
  const payload = buildStudentPayload(studentData)
  const created = await apiRequest('/users/add', {
    method: 'POST',
    body: payload,
  })

  // DummyJSON returns a simulated id (e.g. 209) that is not unique across multiple
  // creations, so we always assign a unique client-side UUID and mark the record as local.
  return normalizeStudent(
    { ...payload, ...created },
    { isLocal: true, clientId: crypto.randomUUID() },
  )
}

/**
 * Sends a simulated update request for an existing DummyJSON student.
 * @param {number|string} id
 * @param {object} studentData
 */
export async function updateStudent(id, studentData) {
  const payload = buildStudentPayload(studentData)
  const updated = await apiRequest(`/users/${id}`, {
    method: 'PUT',
    body: payload,
  })

  return {
    ...payload,
    ...(updated && typeof updated === 'object' ? updated : {}),
    id,
  }
}

/**
 * Sends a simulated delete request for an existing DummyJSON student.
 * @param {number|string} id
 */
export async function deleteStudent(id) {
  return apiRequest(`/users/${id}`, {
    method: 'DELETE',
  })
}
