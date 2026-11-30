/**
 * Combines firstName and lastName into a display name.
 */
export function getFullName(student) {
  return `${student?.firstName ?? ''} ${student?.lastName ?? ''}`.trim()
}

/**
 * Derives up to two uppercase initials for avatar fallbacks.
 */
export function getInitials(firstName, lastName) {
  const first = typeof firstName === 'string' ? firstName.trim().charAt(0) : ''
  const last = typeof lastName === 'string' ? lastName.trim().charAt(0) : ''
  const initials = `${first}${last}`.toUpperCase()
  return initials || '?'
}

/**
 * Formats gender values with readable capitalization.
 */
export function formatGender(gender) {
  if (typeof gender !== 'string' || !gender.trim()) {
    return '—'
  }
  const normalized = gender.trim().toLowerCase()
  return normalized.charAt(0).toUpperCase() + normalized.slice(1)
}

/**
 * Extracts a sorted list of unique university names from the current student collection.
 */
export function getUniqueUniversities(students) {
  const unique = new Set()
  for (const student of students) {
    const uni = typeof student.university === 'string' ? student.university.trim() : ''
    if (uni) {
      unique.add(uni)
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b))
}

/**
 * Applies search, gender filter, university filter, and sorting without mutating the source array.
 */
export function filterAndSortStudents(
  students,
  { searchQuery = '', genderFilter = 'all', universityFilter = 'all', sortOrder = 'default' } = {},
) {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filtered = students.filter((student) => {
    if (genderFilter !== 'all' && student.gender.toLowerCase() !== genderFilter.toLowerCase()) {
      return false
    }

    if (universityFilter !== 'all' && student.university.trim() !== universityFilter) {
      return false
    }

    if (!normalizedQuery) {
      return true
    }

    const firstName = student.firstName.toLowerCase()
    const lastName = student.lastName.toLowerCase()
    const fullName = getFullName(student).toLowerCase()
    const email = student.email.toLowerCase()
    const university = student.university.toLowerCase()

    return (
      firstName.includes(normalizedQuery) ||
      lastName.includes(normalizedQuery) ||
      fullName.includes(normalizedQuery) ||
      email.includes(normalizedQuery) ||
      university.includes(normalizedQuery)
    )
  })

  if (sortOrder === 'default') {
    return filtered
  }

  return [...filtered].sort((a, b) => {
    const comparison = getFullName(a).localeCompare(getFullName(b))
    return sortOrder === 'name-desc' ? -comparison : comparison
  })
}

/**
 * Slices an array for the requested page and computes safe pagination bounds.
 */
export function paginateItems(items, currentPage, pageSize) {
  const totalItems = items.length
  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / pageSize)
  const safePage = totalPages === 0 ? 1 : Math.min(Math.max(1, currentPage), totalPages)
  const startIndex = (safePage - 1) * pageSize
  const endIndex = Math.min(startIndex + pageSize, totalItems)

  return {
    paginatedItems: items.slice(startIndex, endIndex),
    totalItems,
    totalPages,
    safePage,
    startIndex,
    endIndex,
  }
}
