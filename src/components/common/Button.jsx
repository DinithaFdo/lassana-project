const VARIANT_CLASSES = {
  primary:
    'bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600 border border-transparent',
  secondary:
    'bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-slate-500 border border-slate-300',
  danger:
    'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600 border border-transparent',
  dangerOutline:
    'bg-white text-red-600 hover:bg-red-50 focus-visible:outline-red-600 border border-red-300',
}

const SIZE_CLASSES = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: 'px-3.5 py-2 text-sm',
}

export function Button({
  type = 'button',
  variant = 'secondary',
  size = 'md',
  className = '',
  disabled = false,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.secondary} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
