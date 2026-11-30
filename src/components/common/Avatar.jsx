import { useState } from 'react'

/**
 * Displays a 40x40 circular profile image with an initials fallback when
 * the image URL is missing or fails to load.
 */
export function Avatar({ src, alt, initials }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const trimmedSrc = typeof src === 'string' ? src.trim() : ''
  const showFallback = !trimmedSrc || failedSrc === trimmedSrc

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700 select-none"
      >
        {initials}
      </div>
    )
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      width={40}
      height={40}
      loading="lazy"
      onError={() => setFailedSrc(trimmedSrc)}
      className="h-10 w-10 shrink-0 rounded-full border border-slate-200 bg-slate-100 object-cover"
    />
  )
}
