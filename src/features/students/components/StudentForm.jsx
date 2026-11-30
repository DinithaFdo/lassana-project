import { useId, useState } from 'react'
import { Button } from '../../../components/common/Button'
import { GENDER_OPTIONS } from '../constants'
import {
  validateStudentField,
  validateStudentForm,
} from '../utils/studentValidation'

function createInitialValues(student) {
  return {
    firstName: student?.firstName ?? '',
    lastName: student?.lastName ?? '',
    gender: student?.gender ? student.gender.toLowerCase() : '',
    email: student?.email ?? '',
    university: student?.university ?? '',
    image: student?.image ?? '',
  }
}

export function StudentForm({
  initialStudent = null,
  mode = 'create',
  isSubmitting = false,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(() => createInitialValues(initialStudent))
  const [errors, setErrors] = useState({})
  const formId = useId()

  const isEditMode = mode === 'edit'
  const submitLabel = isEditMode
    ? isSubmitting
      ? 'Saving...'
      : 'Save Changes'
    : isSubmitting
      ? 'Adding...'
      : 'Add Student'

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      const nextError = validateStudentField(name, value)
      setErrors((prev) => ({ ...prev, [name]: nextError }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) {
      return
    }

    const { isValid, errors: validationErrors, trimmedValues } =
      validateStudentForm(values)

    if (!isValid) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    onSubmit(trimmedValues)
  }

  function getFieldProps(name) {
    const inputId = `${formId}-${name}`
    const errorId = `${inputId}-error`
    const hasError = Boolean(errors[name])

    return {
      inputId,
      errorId,
      hasError,
      inputClassName: `mt-1 block w-full rounded-md border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-0 disabled:bg-slate-50 disabled:text-slate-500 ${
        hasError
          ? 'border-red-500 focus-visible:outline-red-600'
          : 'border-slate-300 focus-visible:outline-blue-600'
      }`,
    }
  }

  const firstNameField = getFieldProps('firstName')
  const lastNameField = getFieldProps('lastName')
  const genderField = getFieldProps('gender')
  const emailField = getFieldProps('email')
  const universityField = getFieldProps('university')
  const imageField = getFieldProps('image')

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={firstNameField.inputId}
            className="block text-sm font-medium text-slate-700"
          >
            First Name <span className="text-red-600">*</span>
          </label>
          <input
            id={firstNameField.inputId}
            name="firstName"
            type="text"
            required
            disabled={isSubmitting}
            value={values.firstName}
            onChange={handleChange}
            aria-invalid={firstNameField.hasError}
            aria-describedby={
              firstNameField.hasError ? firstNameField.errorId : undefined
            }
            placeholder="e.g. Emily"
            className={firstNameField.inputClassName}
          />
          {firstNameField.hasError ? (
            <p id={firstNameField.errorId} className="mt-1 text-xs text-red-600">
              {errors.firstName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={lastNameField.inputId}
            className="block text-sm font-medium text-slate-700"
          >
            Last Name <span className="text-red-600">*</span>
          </label>
          <input
            id={lastNameField.inputId}
            name="lastName"
            type="text"
            required
            disabled={isSubmitting}
            value={values.lastName}
            onChange={handleChange}
            aria-invalid={lastNameField.hasError}
            aria-describedby={
              lastNameField.hasError ? lastNameField.errorId : undefined
            }
            placeholder="e.g. Johnson"
            className={lastNameField.inputClassName}
          />
          {lastNameField.hasError ? (
            <p id={lastNameField.errorId} className="mt-1 text-xs text-red-600">
              {errors.lastName}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor={genderField.inputId}
          className="block text-sm font-medium text-slate-700"
        >
          Gender <span className="text-red-600">*</span>
        </label>
        <select
          id={genderField.inputId}
          name="gender"
          required
          disabled={isSubmitting}
          value={values.gender}
          onChange={handleChange}
          aria-invalid={genderField.hasError}
          aria-describedby={genderField.hasError ? genderField.errorId : undefined}
          className={genderField.inputClassName}
        >
          <option value="">Select gender</option>
          {GENDER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {genderField.hasError ? (
          <p id={genderField.errorId} className="mt-1 text-xs text-red-600">
            {errors.gender}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={emailField.inputId}
          className="block text-sm font-medium text-slate-700"
        >
          Email <span className="text-red-600">*</span>
        </label>
        <input
          id={emailField.inputId}
          name="email"
          type="email"
          required
          disabled={isSubmitting}
          value={values.email}
          onChange={handleChange}
          aria-invalid={emailField.hasError}
          aria-describedby={emailField.hasError ? emailField.errorId : undefined}
          placeholder="e.g. emily.johnson@example.com"
          className={emailField.inputClassName}
        />
        {emailField.hasError ? (
          <p id={emailField.errorId} className="mt-1 text-xs text-red-600">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={universityField.inputId}
          className="block text-sm font-medium text-slate-700"
        >
          University <span className="text-red-600">*</span>
        </label>
        <input
          id={universityField.inputId}
          name="university"
          type="text"
          required
          disabled={isSubmitting}
          value={values.university}
          onChange={handleChange}
          aria-invalid={universityField.hasError}
          aria-describedby={
            universityField.hasError ? universityField.errorId : undefined
          }
          placeholder="e.g. University of Wisconsin--Madison"
          className={universityField.inputClassName}
        />
        {universityField.hasError ? (
          <p id={universityField.errorId} className="mt-1 text-xs text-red-600">
            {errors.university}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={imageField.inputId}
          className="block text-sm font-medium text-slate-700"
        >
          Photo URL <span className="text-red-600">*</span>
        </label>
        <input
          id={imageField.inputId}
          name="image"
          type="url"
          required
          disabled={isSubmitting}
          value={values.image}
          onChange={handleChange}
          aria-invalid={imageField.hasError}
          aria-describedby={imageField.hasError ? imageField.errorId : undefined}
          placeholder="https://example.com/photo.jpg"
          className={imageField.inputClassName}
        />
        {imageField.hasError ? (
          <p id={imageField.errorId} className="mt-1 text-xs text-red-600">
            {errors.image}
          </p>
        ) : null}
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
        <Button
          type="button"
          variant="secondary"
          disabled={isSubmitting}
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
