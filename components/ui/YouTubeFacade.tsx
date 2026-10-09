'use client'
// components/ui/YouTubeFacade.tsx
// Un video de YouTube que muestra la miniatura hasta que alguien toca play.
//
// Patrón facade: no se monta el iframe hasta el click. Cada iframe de YouTube
// baja cerca de un megabyte de JavaScript apenas carga, aunque nadie le dé
// play; seis en una grilla son la página más pesada del sitio por un contenido
// que la mayoría no va a ver. Con la miniatura, el costo es una imagen.
//
// youtube-nocookie.com: no deja cookies de seguimiento hasta que el video se
// reproduce, así que la página no necesita aviso de cookies por tener videos.
//
// Es la hoja interactiva: el título y la descripción los pinta el bloque en el
// servidor, para que estén en el HTML inicial.

import Image from 'next/image'
import { useState } from 'react'

export function YouTubeFacade({
  id,
  title,
  playLabel,
  thumbnail,
}: {
  id: string
  title: string
  playLabel: string
  /** Miniatura propia en /public. Sin esto, la de YouTube. */
  thumbnail?: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video w-full bg-background/50">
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
          className="group/btn absolute inset-0 h-full w-full"
        >
          {/* alt vacío: el nombre accesible ya lo da el botón, y repetirlo hace
              que el lector de pantalla lea el título dos veces. */}
          <Image
            src={thumbnail ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            unoptimized
            className="h-full w-full object-cover opacity-85 transition-opacity duration-200 group-hover/btn:opacity-100"
          />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-primary-strong text-on-primary shadow-[0_0_28px_var(--accent-primary-22)] transition-transform duration-200 group-hover/btn:scale-110">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
