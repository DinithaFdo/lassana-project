import { Button } from './Button'

/**
 * Generates a compact list of page numbers with ellipsis markers for large page counts.
 */
function buildPageItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const items = [1]
  const windowStart = Math.max(2, currentPage - 1)
  const windowEnd = Math.min(totalPages - 1, currentPage + 1)

  if (windowStart > 2) {
    items.push('ellipsis-left')
  }

  for (let page = windowStart; page <= windowEnd; page += 1) {
    items.push(page)
  }

  if (windowEnd < totalPages - 1) {
    items.push('ellipsis-right')
  }

  items.push(totalPages)
  return items
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  pageSizeOptions,
  startIndex,
  endIndex,
  onPageChange,
  onPageSizeChange,
  itemLabel = 'students',
}) {
  if (totalItems === 0) {
    return null
  }

  const pageItems = buildPageItems(currentPage, totalPages)
  const rangeStart = startIndex + 1
  const rangeEnd = endIndex

  return (
    <div className="mt-4 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <p>
          Showing <span className="font-medium text-slate-900">{rangeStart}–{rangeEnd}</span>{' '}
          of <span className="font-medium text-slate-900">{totalItems}</span>{' '}
          {itemLabel}
        </p>

        {pageSizeOptions?.length ? (
          <div className="flex items-center gap-1.5">
            <label htmlFor="page-size-select" className="text-xs text-slate-500">
              Per page
            </label>
            <select
              id="page-size-select"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600"
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1">
        <Button
          variant="secondary"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          Previous
        </Button>

        {pageItems.map((item) => {
          if (typeof item === 'string') {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="px-2 py-1 text-xs text-slate-500"
              >
                …
              </span>
            )
          }

          const isActive = item === currentPage
          return (
            <Button
              key={item}
              variant={isActive ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => onPageChange(item)}
              aria-label={`Page ${item}`}
              aria-current={isActive ? 'page' : undefined}
              className="min-w-8"
            >
              {item}
            </Button>
          )
        })}

        <Button
          variant="secondary"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          Next
        </Button>
      </nav>
    </div>
  )
}
