import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  isValidHttpUrl,
  trimStudentValues,
  validateStudentField,
  validateStudentForm,
} from '../src/features/students/utils/studentValidation.js'

const VALID_STUDENT = {
  firstName: 'Emily',
  lastName: 'Johnson',
  gender: 'female',
  email: 'emily.johnson@example.com',
  university: 'University of Wisconsin--Madison',
  image: 'https://dummyjson.com/icon/emilys/128',
}

describe('studentValidation', () => {
  it('accepts valid student form values and trims whitespace', () => {
    const result = validateStudentForm({
      firstName: '  Jean-Luc  ',
      lastName: "  O'Connor  ",
      gender: 'male',
      email: '  jean.luc@example.edu  ',
      university: '  MIT  ',
      image: '  https://example.com/avatar  ',
    })

    assert.equal(result.isValid, true)
    assert.deepEqual(result.errors, {})
    assert.deepEqual(result.trimmedValues, {
      firstName: 'Jean-Luc',
      lastName: "O'Connor",
      gender: 'male',
      email: 'jean.luc@example.edu',
      university: 'MIT',
      image: 'https://example.com/avatar',
    })
  })

  it('rejects empty and whitespace-only required text fields', () => {
    const result = validateStudentForm({
      firstName: '   ',
      lastName: '',
      gender: '',
      email: 'invalid-email',
      university: '   ',
      image: 'ftp://example.com/photo.png',
    })

    assert.equal(result.isValid, false)
    assert.equal(result.errors.firstName, 'First name is required.')
    assert.equal(result.errors.lastName, 'Last name is required.')
    assert.equal(result.errors.gender, 'Please select a gender.')
    assert.equal(result.errors.email, 'Please enter a valid email address.')
    assert.equal(result.errors.university, 'University is required.')
    assert.equal(
      result.errors.image,
      'Please enter a valid HTTP or HTTPS photo URL.',
    )
  })

  it('rejects unsafe URL protocols such as javascript: and data:', () => {
    assert.equal(isValidHttpUrl('javascript:alert(1)'), false)
    assert.equal(isValidHttpUrl('data:image/png;base64,abc'), false)
    assert.equal(isValidHttpUrl('http://example.com/photo'), true)
    assert.equal(isValidHttpUrl('https://example.com/photo.webp'), true)
  })

  it('validates individual fields consistently', () => {
    assert.equal(validateStudentField('firstName', 'Ana'), '')
    assert.equal(validateStudentField('email', 'bad'), 'Please enter a valid email address.')
    assert.deepEqual(trimStudentValues(VALID_STUDENT), VALID_STUDENT)
  })
})
