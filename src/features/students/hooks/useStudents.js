import { useCallback, useEffect, useRef, useState } from 'react'
import {
  createStudent as createStudentRequest,
  deleteStudent as deleteStudentRequest,
  getStudents,
  updateStudent as updateStudentRequest,
} from '../../../services/studentService'

/**
 * Manages the student collection, initial loading, and simulated DummyJSON mutations.
 * Keeps local state synchronized after successful API responses without refetching.
 */
export function useStudents({ onInitialLoadSuccess, onInitialLoadError } = {}) {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isCreating, setIsCreating] = useState(false)
  const [updatingClientId, setUpdatingClientId] = useState(null)
  const [deletingClientIds, setDeletingClientIds] = useState(() => new Set())

  const abortControllerRef = useRef(null)
  const onLoadSuccessRef = useRef(onInitialLoadSuccess)
  const onLoadErrorRef = useRef(onInitialLoadError)

  useEffect(() => {
    onLoadSuccessRef.current = onInitialLoadSuccess
    onLoadErrorRef.current = onInitialLoadError
  }, [onInitialLoadSuccess, onInitialLoadError])

  const executeFetch = useCallback(async (controller) => {
    try {
      const { students: loadedStudents } = await getStudents(controller.signal)
      if (controller.signal.aborted) {
        return
      }
      setStudents(loadedStudents)
      onLoadSuccessRef.current?.()
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted) {
        return
      }
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to load students. Please try again.'
      setError(message)
      onLoadErrorRef.current?.(message)
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false)
      }
    }
  }, [])

  const retryLoad = useCallback(() => {
    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller
    setIsLoading(true)
    setError(null)
    return executeFetch(controller)
  }, [executeFetch])

  useEffect(() => {
    const controller = new AbortController()
    abortControllerRef.current = controller

    async function fetchInitialStudents() {
      try {
        const { students: loadedStudents } = await getStudents(controller.signal)
        if (controller.signal.aborted) {
          return
        }
        setStudents(loadedStudents)
        onLoadSuccessRef.current?.()
      } catch (err) {
        if (err?.name === 'AbortError' || controller.signal.aborted) {
          return
        }
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'Unable to load students. Please try again.'
        setError(message)
        onLoadErrorRef.current?.(message)
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchInitialStudents()

    return () => {
      controller.abort()
    }
  }, [])

  const addStudent = useCallback(async (formValues) => {
    setIsCreating(true)
    try {
      const newStudent = await createStudentRequest(formValues)
      setStudents((prev) => [newStudent, ...prev])
      return { ok: true, student: newStudent }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to add student.',
      }
    } finally {
      setIsCreating(false)
    }
  }, [])

  const editStudent = useCallback(async (targetStudent, formValues) => {
    if (!targetStudent) {
      return { ok: false, error: 'Student record not found.' }
    }

    setUpdatingClientId(targetStudent.clientId)
    try {
      // Locally created students do not exist on DummyJSON's server, so we only send
      // PUT requests for original API records and update local records directly.
      let mergedFields = { ...formValues }
      if (!targetStudent.isLocal && targetStudent.id !== null) {
        const updatedFromApi = await updateStudentRequest(targetStudent.id, formValues)
        mergedFields = {
          firstName: updatedFromApi.firstName ?? formValues.firstName,
          lastName: updatedFromApi.lastName ?? formValues.lastName,
          gender: updatedFromApi.gender ?? formValues.gender,
          email: updatedFromApi.email ?? formValues.email,
          university: updatedFromApi.university ?? formValues.university,
          image: updatedFromApi.image ?? formValues.image,
        }
      }

      setStudents((prev) =>
        prev.map((student) =>
          student.clientId === targetStudent.clientId
            ? { ...student, ...mergedFields }
            : student,
        ),
      )

      return { ok: true }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to update student.',
      }
    } finally {
      setUpdatingClientId(null)
    }
  }, [])

  const removeStudent = useCallback(async (targetStudent) => {
    if (!targetStudent) {
      return { ok: false, error: 'Student record not found.' }
    }

    setDeletingClientIds((prev) => {
      const next = new Set(prev)
      next.add(targetStudent.clientId)
      return next
    })

    try {
      // Locally created students only exist in client state; skip remote DELETE.
      if (!targetStudent.isLocal && targetStudent.id !== null) {
        await deleteStudentRequest(targetStudent.id)
      }

      setStudents((prev) =>
        prev.filter((student) => student.clientId !== targetStudent.clientId),
      )

      return { ok: true }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to delete student.',
      }
    } finally {
      setDeletingClientIds((prev) => {
        const next = new Set(prev)
        next.delete(targetStudent.clientId)
        return next
      })
    }
  }, [])

  return {
    students,
    isLoading,
    error,
    isCreating,
    updatingClientId,
    deletingClientIds,
    retryLoad,
    addStudent,
    editStudent,
    removeStudent,
  }
}
