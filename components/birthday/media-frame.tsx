'use client'

import { useState } from 'react'
import { ImageIcon, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

type MediaFrameProps = {
  src: string
  alt: string
  className?: string
  aspect?: string
  video?: string
  priority?: boolean
  showVideo?: boolean
}

export function MediaFrame({
  src,
  alt,
  className,
  aspect = 'aspect-[4/5]',
  video,
  showVideo = false,
}: MediaFrameProps) {
  const [errored, setErrored] = useState(false)

  const BASE_PATH =
  process.env.NODE_ENV === 'production' ? '/birthday-universe' : ''

  function mediaPath(path?: string) {
    if (!path) return ''
    if (path.startsWith('/birthday-universe/')) return path
    if (path.startsWith('/media/')) return `${BASE_PATH}${path}`
  return path
}

  const mediaSrc = mediaPath(src)
  const videoSrc = mediaPath(video)

  if (errored) {
    return (
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden rounded-2xl border border-cream/15 bg-gradient-to-br from-midnight via-[oklch(0.22_0.03_280)] to-midnight-deep',
          video && showVideo ? 'aspect-video' : aspect,
          className,
        )}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <ImageIcon
            className="h-6 w-6 text-cream/30"
            strokeWidth={1.25}
            aria-hidden="true"
          />

          <p className="font-sans text-[11px] tracking-wide text-cream/35">
            Add {src.split('/').pop()}
          </p>
        </div>

        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/10" />
      </div>
    )
  }

  /*
   * LIGHTBOX MODE
   * When showVideo=true, render the actual video.
   * There is no video in the gallery card, so there can
   * never be two videos playing at the same time.
   */
  if (video && showVideo) {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl bg-midnight-deep',
          'aspect-video',
          className,
        )}
      >
        <video
          src={videoSrc}
          poster={mediaSrc}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-contain"
          onError={() => setErrored(true)}
        >
          <track kind="captions" />
        </video>
      </div>
    )
  }

  /*
   * GALLERY THUMBNAIL MODE
   * Only the image is rendered here.
   * The play icon is visual only.
   */
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl',
        aspect,
        className,
      )}
    >
      <img
        src={mediaSrc || '/placeholder.svg'}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        onError={() => setErrored(true)}
      />

      {video && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-midnight-deep/10">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 shadow-lg">
            <Play
              className="ml-0.5 h-5 w-5 fill-midnight text-midnight"
              aria-hidden="true"
            />
          </span>
        </div>
      )}
    </div>
  )
}