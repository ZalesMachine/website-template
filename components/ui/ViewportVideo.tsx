'use client'
// components/ui/ViewportVideo.tsx
// Un video que corre solo mientras está en pantalla.
//
// Tres decisiones que importan:
//
// 1. No arranca al cargar la página. Varios videos reproduciéndose a la vez
//    son megas de descarga y varios decodificadores corriendo en un teléfono.
//    Cada uno empieza cuando ENTRA en viewport y se pausa cuando sale, con
//    IntersectionObserver.
//
// 2. preload="none" y poster obligatorio. Sin preload none el navegador baja
//    todos los videos apenas carga la página, aunque estén abajo del fold y
//    nadie llegue a verlos. Sin poster, se ve un rectángulo negro hasta que
//    llega el primer cuadro.
//
// 3. Respeta prefers-reduced-motion: queda el poster quieto. Si el video tiene
//    controles, la persona le da play cuando quiere; si es un loop decorativo,
//    el poster ya cuenta lo mismo.
//
// `muted` + `playsInline` es lo que permite que arranque solo en iOS y en
// Chrome: el autoplay con sonido lo bloquea todo navegador.

import { useEffect, useRef, useSyncExternalStore } from 'react'

const MQ = '(prefers-reduced-motion: reduce)'

/** La preferencia, leída de forma segura en el servidor (donde no existe) y
 *  actualizada si cambia con la página abierta. */
function usePrefersStill(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(MQ)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    () => window.matchMedia(MQ).matches,
    () => true,
  )
}

export function ViewportVideo({
  src,
  poster,
  label,
  controls = false,
  loop = true,
  className = 'h-full w-full object-cover',
}: {
  src: string
  /** Ruta de la imagen que se ve antes del primer cuadro y con movimiento reducido. */
  poster: string
  /** Qué muestra el video, para lectores de pantalla. */
  label: string
  /** true para videos con voz o de más de unos segundos: subir el volumen, adelantar. */
  controls?: boolean
  loop?: boolean
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const still = usePrefersStill()

  useEffect(() => {
    const video = ref.current
    if (!video || still) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() devuelve una promesa que rechaza si el navegador bloquea la
        // reproducción. Sin el catch, eso aparece como un error sin manejar en
        // consola cada vez que alguien scrollea.
        if (entry.isIntersecting) void video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [still])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop={loop}
      playsInline
      controls={controls}
      preload="none"
      className={className}
    />
  )
}
