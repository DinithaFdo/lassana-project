export function LoadingState({ message = 'Loading...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border border-slate-200 bg-white p-8 text-center"
    >
      <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
      <p className="text-sm font-medium text-slate-700">{message}</p>
    </div>
  )
}
