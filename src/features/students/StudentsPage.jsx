import { useCallback, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/common/ErrorState'
import { LoadingState } from '../../components/common/LoadingState'
import { Pagination } from '../../components/common/Pagination'
import { useDebounce } from '../../hooks/useDebounce'
import { StudentFormModal } from './components/StudentFormModal'
import { StudentTable } from './components/StudentTable'
import { StudentToolbar } from './components/StudentToolbar'
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  SEARCH_DEBOUNCE_MS,
} from './constants'
import { useStudents } from './hooks/useStudents'
import {
  filterAndSortStudents,
  getFullName,
  getUniqueUniversities,
  paginateItems,
} from './utils/studentUtils'

const INITIAL_MODAL_STATE = {
  isOpen: false,
  mode: 'create',
  student: null,
}

export function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [genderFilter, setGenderFilter] = useState('all')
  const [universityFilter, setUniversityFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [modalState, setModalState] = useState(INITIAL_MODAL_STATE)

  const hasNotifiedInitialLoadRef = useRef(false)
  const debouncedSearch = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS)

  const handleInitialLoadSuccess = useCallback(() => {
    if (hasNotifiedInitialLoadRef.current) {
      return
    }
    hasNotifiedInitialLoadRef.current = true
    toast.success('Students loaded successfully.')
  }, [])

  const handleInitialLoadError = useCallback(() => {
    toast.error('Failed to load students. Please try again.')
  }, [])

  const {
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
  } = useStudents({
    onInitialLoadSuccess: handleInitialLoadSuccess,
    onInitialLoadError: handleInitialLoadError,
  })

  const universityOptions = useMemo(
    () => getUniqueUniversities(students),
    [students],
  )

  const effectiveUniversityFilter =
    universityFilter === 'all' || universityOptions.includes(universityFilter)
      ? universityFilter
      : 'all'

  const filteredStudents = useMemo(
    () =>
      filterAndSortStudents(students, {
        searchQuery: debouncedSearch,
        genderFilter,
        universityFilter: effectiveUniversityFilter,
        sortOrder,
      }),
    [students, debouncedSearch, genderFilter, effectiveUniversityFilter, sortOrder],
  )

  const pagination = useMemo(
    () => paginateItems(filteredStudents, currentPage, pageSize),
    [filteredStudents, currentPage, pageSize],
  )

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    genderFilter !== 'all' ||
    effectiveUniversityFilter !== 'all' ||
    sortOrder !== 'default'

  const isModalSubmitting =
    modalState.mode === 'edit'
      ? Boolean(
          modalState.student &&
            updatingClientId === modalState.student.clientId,
        )
      : isCreating

  function handleSearchChange(value) {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  function handleGenderChange(value) {
    setGenderFilter(value)
    setCurrentPage(1)
  }

  function handleUniversityChange(value) {
    setUniversityFilter(value)
    setCurrentPage(1)
  }

  function handleSortChange(value) {
    setSortOrder(value)
    setCurrentPage(1)
  }

  function handlePageSizeChange(nextSize) {
    setPageSize(nextSize)
    setCurrentPage(1)
  }

  function handleClearFilters() {
    setSearchQuery('')
    setGenderFilter('all')
    setUniversityFilter('all')
    setSortOrder('default')
    setCurrentPage(1)
  }

  function handleRetryLoad() {
    hasNotifiedInitialLoadRef.current = false
    retryLoad()
  }

  function openCreateModal() {
    setModalState({
      isOpen: true,
      mode: 'create',
      student: null,
    })
  }

  function openEditModal(student) {
    setModalState({
      isOpen: true,
      mode: 'edit',
      student,
    })
  }

  function closeModal() {
    if (isModalSubmitting) {
      return
    }
    setModalState(INITIAL_MODAL_STATE)
  }

  async function handleFormSubmit(trimmedValues) {
    if (modalState.mode === 'create') {
      const result = await addStudent(trimmedValues)
      if (!result.ok) {
        toast.error('Failed to add student. Please try again.')
        return
      }

      setModalState(INITIAL_MODAL_STATE)
      handleClearFilters()
      toast.success('Student added successfully.')
      return
    }

    const confirmed = window.confirm(
      'Are you sure you want to update this student?',
    )
    if (!confirmed) {
      return
    }

    const result = await editStudent(modalState.student, trimmedValues)
    if (!result.ok) {
      toast.error('Failed to update student. Please try again.')
      return
    }

    setModalState(INITIAL_MODAL_STATE)
    toast.success('Student updated successfully.')
  }

  async function handleDeleteStudent(student) {
    if (deletingClientIds.has(student.clientId)) {
      return
    }

    const fullName = getFullName(student) || 'this student'
    const confirmed = window.confirm(
      `Are you sure you want to delete ${fullName}? This action cannot be undone in the current session.`,
    )
    if (!confirmed) {
      return
    }

    const wasLastOnPage = pagination.paginatedItems.length === 1
    const result = await removeStudent(student)
    if (!result.ok) {
      toast.error('Failed to delete student. Please try again.')
      return
    }

    if (wasLastOnPage && pagination.safePage > 1) {
      setCurrentPage(pagination.safePage - 1)
    }

    toast.success('Student deleted successfully.')
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Student Management System
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Search, filter, add, update, and manage student records.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Demo mode using DummyJSON mock API — changes persist in memory for the current session only.
        </p>
      </header>

      <StudentToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        genderFilter={genderFilter}
        onGenderChange={handleGenderChange}
        universityFilter={effectiveUniversityFilter}
        onUniversityChange={handleUniversityChange}
        universityOptions={universityOptions}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
        onAddClick={openCreateModal}
        isDisabled={isLoading || Boolean(error)}
      />

      {isLoading ? (
        <LoadingState message="Loading students..." />
      ) : error ? (
        <ErrorState message={error} onRetry={handleRetryLoad} />
      ) : students.length === 0 ? (
        <EmptyState
          message="No students available."
          actionLabel="Add Student"
          onAction={openCreateModal}
        />
      ) : filteredStudents.length === 0 ? (
        <EmptyState
          message="No students match your search."
          actionLabel="Clear Filters"
          onAction={handleClearFilters}
        />
      ) : (
        <>
          <StudentTable
            students={pagination.paginatedItems}
            onEdit={openEditModal}
            onDelete={handleDeleteStudent}
            updatingClientId={updatingClientId}
            deletingClientIds={deletingClientIds}
          />
          <Pagination
            currentPage={pagination.safePage}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            pageSize={pageSize}
            pageSizeOptions={PAGE_SIZE_OPTIONS}
            startIndex={pagination.startIndex}
            endIndex={pagination.endIndex}
            onPageChange={setCurrentPage}
            onPageSizeChange={handlePageSizeChange}
            itemLabel={pagination.totalItems === 1 ? 'student' : 'students'}
          />
        </>
      )}

      <StudentFormModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        initialStudent={modalState.student}
        isSubmitting={isModalSubmitting}
        onSubmit={handleFormSubmit}
        onClose={closeModal}
      />
    </main>
  )
}
