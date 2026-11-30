import { Button } from './Button'

export function EmptyState({ message, actionLabel, onAction }) {
  return (
    <div
      role="status"
      className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center"
    >
      <p className="text-sm font-medium text-slate-700">{message}</p>
      {actionLabel && onAction ? (
        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
