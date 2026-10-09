'use client'
// components/blog/VideoEmbed.tsx
// El reproductor de un post que tiene `video:` en el frontmatter.
//
// Patrón facade: no se monta el iframe hasta que alguien toca play. Un player de
// YouTube son cientos de KB de JS de terceros; cargarlo de entrada en un
// artículo que la mayoría scrollea sin mirar el video castiga el LCP por nada.
// youtube-nocookie.com: no deja cookies hasta que hay play.
//
// Por qué el video va en el frontmatter y no como iframe en el .md: la
// allowlist de lib/markdown.ts no deja pasar iframes, a propósito.

import { useState } from 'react'
import Image from 'next/image'

export function VideoEmbed({ id, title, playLabel }: { id: string; title: string; playLabel: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className="mb-10">
      <div className="relative aspect-video w-full overflow-hidden rounded-card border border-line bg-surface">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${playLabel}: ${title}`}
            className="group absolute inset-0 h-full w-full"
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              width={480}
              height={360}
              unoptimized
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-primary-strong text-on-primary shadow-[0_0_32px_var(--accent-primary-22)] transition-transform group-hover:scale-110">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
    </figure>
  )
}
