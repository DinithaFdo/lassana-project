import { GENDER_OPTIONS } from '../constants.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ALLOWED_GENDERS = new Set(GENDER_OPTIONS.map((option) => option.value))

export function isValidHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return false
  }
  try {
    const parsed = new URL(value.trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function trimStudentValues(values) {
  return {
    firstName: (values?.firstName ?? '').trim(),
    lastName: (values?.lastName ?? '').trim(),
    gender: (values?.gender ?? '').trim().toLowerCase(),
    email: (values?.email ?? '').trim(),
    university: (values?.university ?? '').trim(),
    image: (values?.image ?? '').trim(),
  }
}

/**
 * Validates a single student form field and returns an error message or empty string.
 */
export function validateStudentField(field, value) {
  const trimmed = typeof value === 'string' ? value.trim() : ''

  switch (field) {
    case 'firstName':
      return trimmed ? '' : 'First name is required.'
    case 'lastName':
      return trimmed ? '' : 'Last name is required.'
    case 'gender':
      return ALLOWED_GENDERS.has(trimmed.toLowerCase())
        ? ''
        : 'Please select a gender.'
    case 'email':
      return trimmed && EMAIL_PATTERN.test(trimmed)
        ? ''
        : 'Please enter a valid email address.'
    case 'university':
      return trimmed ? '' : 'University is required.'
    case 'image':
      return isValidHttpUrl(trimmed)
        ? ''
        : 'Please enter a valid HTTP or HTTPS photo URL.'
    default:
      return ''
  }
}

/**
 * Validates all student form fields and returns { isValid, errors, trimmedValues }.
 */
export function validateStudentForm(values) {
  const trimmedValues = trimStudentValues(values)
  const fields = ['firstName', 'lastName', 'gender', 'email', 'university', 'image']
  const errors = {}

  for (const field of fields) {
    const message = validateStudentField(field, trimmedValues[field])
    if (message) {
      errors[field] = message
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    trimmedValues,
  }
}
