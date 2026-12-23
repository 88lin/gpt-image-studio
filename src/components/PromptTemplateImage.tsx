import { useRef, useState, type ImgHTMLAttributes } from 'react'
import { useNearViewport } from '../hooks/useNearViewport'

export function PromptTemplateImage({ src, alt, className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failure, setFailure] = useState({ src, attempt: 0 })
  const attempt = failure.src === src ? failure.attempt : 0
  const match = src?.match(/^https:\/\/cdn\.jsdmirror\.com\/gh\/([^/]+\/[^@]+)@([^/]+)\/(.+)$/)
  const fallback = match ? `https://raw.githubusercontent.com/${match[1]}/${match[2]}/${match[3]}` : undefined
  const currentSrc = attempt === 0 ? src : attempt === 1 ? fallback : undefined

  if (!currentSrc) {
    return (
      <div role="status" className={`flex min-h-24 items-center justify-center rounded-2xl bg-zinc-100 p-4 text-center text-xs text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 ${className ?? ''}`}>
        示例图暂时无法加载
      </div>
    )
  }

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt ?? ''}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailure({ src, attempt: attempt + 1 })}
    />
  )
}

export function NearViewportImage({
  src,
  alt,
  className = '',
}: {
  src?: string
  alt?: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearViewport(ref)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)

  if (!src) {
    return (
      <div className={`flex items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-400 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-500 ${className}`}>
        无示例图
      </div>
    )
  }

  const loaded = loadedSrc === src

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${className}`}
    >
      {!loaded && <div className="absolute inset-0 animate-pulse bg-zinc-200/60 dark:bg-white/[0.05]" aria-hidden="true" />}
      {near && (
        <PromptTemplateImage
          src={src}
          alt={alt ?? ''}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          onLoad={() => setLoadedSrc(src)}
          className={`block h-full w-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
