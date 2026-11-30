import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  filterAndSortStudents,
  formatGender,
  getFullName,
  getInitials,
  getUniqueUniversities,
  paginateItems,
} from '../src/features/students/utils/studentUtils.js'

const SAMPLE_STUDENTS = [
  {
    clientId: 'api-1',
    firstName: 'Emily',
    lastName: 'Johnson',
    gender: 'female',
    email: 'emily.johnson@x.dummyjson.com',
    image: 'https://dummyjson.com/icon/emilys/128',
    university: 'University of Wisconsin--Madison',
  },
  {
    clientId: 'api-2',
    firstName: 'Michael',
    lastName: 'Williams',
    gender: 'male',
    email: 'michael.williams@x.dummyjson.com',
    image: 'https://dummyjson.com/icon/michaelw/128',
    university: 'Ohio State University',
  },
  {
    clientId: 'local-1',
    firstName: 'Aria',
    lastName: 'Chen',
    gender: 'female',
    email: 'aria.chen@example.com',
    image: 'https://example.com/aria.jpg',
    university: 'Ohio State University',
  },
]

describe('studentUtils', () => {
  it('formats full name, initials, and gender', () => {
    assert.equal(getFullName(SAMPLE_STUDENTS[0]), 'Emily Johnson')
    assert.equal(getInitials('Emily', 'Johnson'), 'EJ')
    assert.equal(getInitials('', ''), '?')
    assert.equal(formatGender('female'), 'Female')
    assert.equal(formatGender(''), '—')
  })

  it('extracts sorted unique universities', () => {
    assert.deepEqual(getUniqueUniversities(SAMPLE_STUDENTS), [
      'Ohio State University',
      'University of Wisconsin--Madison',
    ])
  })

  it('filters by search query (first, last, full name, email, university) case-insensitively', () => {
    const byFullName = filterAndSortStudents(SAMPLE_STUDENTS, {
      searchQuery: '  emily johnson ',
    })
    assert.equal(byFullName.length, 1)
    assert.equal(byFullName[0].clientId, 'api-1')

    const byUniversity = filterAndSortStudents(SAMPLE_STUDENTS, {
      searchQuery: 'ohio',
    })
    assert.equal(byUniversity.length, 2)
  })

  it('combines gender filter, university filter, and sorting without mutating source', () => {
    const originalOrder = SAMPLE_STUDENTS.map((s) => s.clientId)

    const result = filterAndSortStudents(SAMPLE_STUDENTS, {
      genderFilter: 'female',
      universityFilter: 'all',
      sortOrder: 'name-asc',
    })

    assert.deepEqual(
      result.map((s) => s.clientId),
      ['local-1', 'api-1'],
    )
    assert.deepEqual(
      SAMPLE_STUDENTS.map((s) => s.clientId),
      originalOrder,
    )
  })

  it('paginates items and clamps out-of-range pages safely', () => {
    const page1 = paginateItems(SAMPLE_STUDENTS, 1, 2)
    assert.equal(page1.totalPages, 2)
    assert.equal(page1.safePage, 1)
    assert.equal(page1.startIndex, 0)
    assert.equal(page1.endIndex, 2)
    assert.equal(page1.paginatedItems.length, 2)

    const clamped = paginateItems(SAMPLE_STUDENTS, 5, 2)
    assert.equal(clamped.safePage, 2)
    assert.equal(clamped.paginatedItems.length, 1)

    const empty = paginateItems([], 1, 10)
    assert.equal(empty.totalPages, 0)
    assert.equal(empty.safePage, 1)
    assert.equal(empty.paginatedItems.length, 0)
  })
})
