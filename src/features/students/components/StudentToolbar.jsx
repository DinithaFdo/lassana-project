import { Button } from '../../../components/common/Button'
import { GENDER_OPTIONS, SORT_OPTIONS } from '../constants'

export function StudentToolbar({
  searchQuery,
  onSearchChange,
  genderFilter,
  onGenderChange,
  universityFilter,
  onUniversityChange,
  universityOptions,
  sortOrder,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
  onAddClick,
  isDisabled = false,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="w-full sm:w-64">
          <label htmlFor="student-search" className="sr-only">
            Search students
          </label>
          <input
            id="student-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search students..."
            disabled={isDisabled}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600 disabled:bg-slate-50 disabled:text-slate-500"
          />
        </div>

        <div className="w-full sm:w-auto">
          <label htmlFor="gender-filter" className="sr-only">
            Filter by gender
          </label>
          <select
            id="gender-filter"
            value={genderFilter}
            onChange={(e) => onGenderChange(e.target.value)}
            disabled={isDisabled}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600 disabled:bg-slate-50 disabled:text-slate-500 sm:w-36"
          >
            <option value="all">All genders</option>
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-auto">
          <label htmlFor="university-filter" className="sr-only">
            Filter by university
          </label>
          <select
            id="university-filter"
            value={universityFilter}
            onChange={(e) => onUniversityChange(e.target.value)}
            disabled={isDisabled}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600 disabled:bg-slate-50 disabled:text-slate-500 sm:w-52"
          >
            <option value="all">All universities</option>
            {universityOptions.map((university) => (
              <option key={university} value={university}>
                {university}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-auto">
          <label htmlFor="sort-order" className="sr-only">
            Sort students
          </label>
          <select
            id="sort-order"
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
            disabled={isDisabled}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600 disabled:bg-slate-50 disabled:text-slate-500 sm:w-40"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters ? (
          <Button
            variant="secondary"
            size="md"
            onClick={onClearFilters}
            disabled={isDisabled}
          >
            Clear Filters
          </Button>
        ) : null}
      </div>

      <div className="flex justify-end">
        <Button
          variant="primary"
          size="md"
          onClick={onAddClick}
          disabled={isDisabled}
          className="w-full sm:w-auto"
        >
          Add Student
        </Button>
      </div>
    </div>
  )
}
