'use client'
// components/ui/ImageRotator.tsx
// Varias imágenes en el mismo lugar, una a la vez.
//
// Una a la vez y no en fila: tres piezas lado a lado miden un tercio del ancho
// cada una, y se ve que hay piezas pero no se lee ninguna, que es justo lo que
// tienen que probar. Rotando, cada una ocupa el ancho entero y se ve a la
// resolución que necesita.
//
// Tres cosas que hacen que esto no moleste:
//  · rota sola, pero SOLO mientras está en pantalla: un temporizador vivo en
//    una sección que nadie mira es trabajo de más en el hilo principal, y en un
//    teléfono se nota;
//  · con prefers-reduced-motion no rota: queda la primera y se navega a mano;
//  · los puntos de abajo son botones de verdad, con el alt de su imagen como
//    nombre y aria-current en la activa.
//
// Sin JS se ve la primera imagen: las demás están en el HTML (con su alt), solo
// que transparentes.

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { Img } from '@/config/types'

export function ImageRotator({
  images,
  interval = 5000,
  className = 'aspect-video',
}: {
  images: Img[]
  /** Milisegundos entre una imagen y la siguiente. */
  interval?: number
  /** Proporción de la caja. object-contain adentro: la imagen se ve entera. */
  className?: string
}) {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || images.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setActive((i) => (i + 1) % images.length), interval)
    return () => window.clearInterval(id)
  }, [visible, images.length, interval])

  return (
    <div ref={box} className="min-w-0">
      <div className={`relative overflow-hidden rounded-card border border-line bg-background/50 ${className}`}>
        {images.map((img, i) => (
          <div
            key={img.src}
            aria-hidden={i !== active}
            className={`absolute inset-0 transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              // next/image no optimiza SVG (y lo rechaza sin esta marca): un
              // SVG ya es liviano y nítido a cualquier tamaño.
              unoptimized={img.src.endsWith('.svg')}
              className="object-contain"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-end gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={img.alt}
              aria-current={i === active}
              // El área tocable es el botón entero (24px), no el punto: un
              // punto de 6px es imposible de acertar con el dedo.
              className="group grid h-6 min-w-6 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 bg-secondary' : 'w-1.5 bg-heading/25 group-hover:bg-heading/50'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
