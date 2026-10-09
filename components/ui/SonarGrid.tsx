'use client'
// components/ui/SonarGrid.tsx
// Campo de puntos que responde con ondas expansivas, tipo sonar (un cliente,
// adaptado de un componente de 21st.dev).
//
// Va detrás del bloque del problema cuando el titular habla de no ver: un
// sonar es el instrumento con el que se ve donde el ojo no llega, así que el
// fondo argumenta lo mismo que el texto en vez de decorar.
//
// El color sale de la variable --accent-primary-rgb y no de theme.config: si un
// sitio la pisa, el sonar la sigue, igual que el resto.
//
// EL DETALLE QUE MÁS IMPORTA: el bucle NO corre siempre. Mientras no hay
// ninguna onda viva, el componente duerme con un setTimeout y solo despierta
// para el próximo ping. Un requestAnimationFrame permanente detrás de una
// sección entera es batería tirada. Fuera de pantalla o con la pestaña oculta
// no hace nada.
//
// Con movimiento reducido dibuja la grilla quieta, sin ondas.

import { useEffect, useRef, type ReactNode } from 'react'

type Ring = { x: number; y: number; born: number }

const MAX_DPR = 2
const TAU = Math.PI * 2

export function SonarGrid({
  children,
  className = '',
  spacing = 28,
  dotRadius = 1.3,
  baseOpacity = 0.22,
  pingEvery = 3.2,
  speed = 240,
  ringWidth = 96,
  amplitude = 2.4,
  maxRings = 5,
  pingArea = [0.12, 0.18, 0.88, 0.82],
}: {
  children?: ReactNode
  className?: string
  /** Distancia entre puntos, en px. */
  spacing?: number
  dotRadius?: number
  /** Opacidad del punto en reposo. Los que toca la onda van a 1. */
  baseOpacity?: number
  /** Segundos entre ondas automáticas. 0 las apaga (solo responde al click). */
  pingEvery?: number
  /** Velocidad del frente de onda, px por segundo. */
  speed?: number
  ringWidth?: number
  /** Cuánto crece un punto en el pico de la onda. */
  amplitude?: number
  maxRings?: number
  /** Dónde pueden nacer las ondas: [x0, y0, x1, y1] en fracciones del lienzo. */
  pingArea?: [number, number, number, number]
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const opts = useRef({ spacing, dotRadius, baseOpacity, pingEvery, speed, ringWidth, amplitude, maxRings, pingArea })

  useEffect(() => {
    opts.current = { spacing, dotRadius, baseOpacity, pingEvery, speed, ringWidth, amplitude, maxRings, pingArea }
  })

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!host || !canvas || !ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let rings: Ring[] = []
    let color = ''
    let w = 0
    let h = 0
    let raf = 0
    let timer = 0
    let visible = true
    let seeded = false
    let nextPing = performance.now() + opts.current.pingEvery * 1000

    const addRing = (x: number, y: number, born: number) => {
      rings.push({ x, y, born })
      while (rings.length > opts.current.maxRings) rings.shift()
    }

    const draw = (now: number) => {
      const o = opts.current
      // Vida de una onda: lo que tarda en salirse del lienzo por la diagonal.
      const life = (Math.hypot(w, h) + o.ringWidth) / o.speed
      rings = rings.filter((r) => (now - r.born) / 1000 < life)
      const live = rings.map((r) => {
        const age = (now - r.born) / 1000
        const radius = age * o.speed
        return { x: r.x, y: r.y, radius, reach: radius + o.ringWidth, fade: 1 - age / life }
      })

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = color

      const cols = Math.ceil(w / o.spacing) + 1
      const rows = Math.ceil(h / o.spacing) + 1
      const ox = (w - (cols - 1) * o.spacing) / 2
      const oy = (h - (rows - 1) * o.spacing) / 2

      // Pasada 1: todos los puntos en reposo en UN path y UN fill. Dibujarlos
      // de a uno son miles de llamadas por cuadro.
      const hot: number[] = []
      ctx.globalAlpha = o.baseOpacity
      ctx.beginPath()
      for (let i = 0; i < cols; i++) {
        const cx = ox + i * o.spacing
        for (let j = 0; j < rows; j++) {
          const cy = oy + j * o.spacing
          let energy = 0
          for (const r of live) {
            // Descarte rápido por caja antes de calcular la raíz cuadrada.
            if (Math.abs(cx - r.x) > r.reach || Math.abs(cy - r.y) > r.reach) continue
            const d = Math.abs(Math.hypot(cx - r.x, cy - r.y) - r.radius)
            if (d >= o.ringWidth) continue
            const t = 1 - d / o.ringWidth
            const k = t * t * (3 - 2 * t) * r.fade
            if (k > energy) energy = k
          }
          if (energy < 0.01) {
            ctx.moveTo(cx + o.dotRadius, cy)
            ctx.arc(cx, cy, o.dotRadius, 0, TAU)
          } else {
            hot.push(cx, cy, energy)
          }
        }
      }
      ctx.fill()

      // Pasada 2: solo los puntos sobre un frente de onda llevan su propia
      // opacidad y su propio radio.
      for (let k = 0; k < hot.length; k += 3) {
        const energy = hot[k + 2] ?? 0
        ctx.globalAlpha = o.baseOpacity + (1 - o.baseOpacity) * energy
        ctx.beginPath()
        ctx.arc(hot[k] ?? 0, hot[k + 1] ?? 0, o.dotRadius * (1 + o.amplitude * energy), 0, TAU)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // El color se lee acá y no por cuadro: getComputedStyle es caro.
      color = `rgb(${getComputedStyle(host).getPropertyValue('--accent-primary-rgb').trim()})`
      if (!seeded) {
        seeded = true
        const [x0, y0, x1, y1] = opts.current.pingArea
        if (!reduce.matches) {
          // Una onda ya a medio expandir, para que el primer cuadro muestre la
          // idea en vez de una grilla muerta.
          addRing(w * (x0 + (x1 - x0) * 0.66), h * (y0 + (y1 - y0) * 0.36), performance.now() - 500)
        }
      }
      draw(performance.now())
    }

    const tick = (now: number) => {
      raf = 0
      if (!visible || document.hidden) return
      if (reduce.matches) {
        rings = []
        draw(now)
        return
      }
      const o = opts.current
      if (o.pingEvery > 0 && now >= nextPing) {
        const [x0, y0, x1, y1] = o.pingArea
        addRing(w * (x0 + Math.random() * (x1 - x0)), h * (y0 + Math.random() * (y1 - y0)), now)
        nextPing = now + o.pingEvery * 1000
      }
      draw(now)
      // Con ondas vivas se anima; sin ondas, duerme hasta el próximo ping.
      if (rings.length > 0) raf = requestAnimationFrame(tick)
      else if (o.pingEvery > 0) {
        window.clearTimeout(timer)
        timer = window.setTimeout(() => tick(performance.now()), Math.max(16, nextPing - now))
      }
    }

    const wake = () => {
      if (!raf) {
        window.clearTimeout(timer)
        raf = requestAnimationFrame(tick)
      }
    }

    const onDown = (e: PointerEvent) => {
      if (reduce.matches) return
      const rect = host.getBoundingClientRect()
      addRing(e.clientX - rect.left, e.clientY - rect.top, performance.now())
      wake()
    }
    const onVisibility = () => {
      if (!document.hidden) wake()
    }

    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (visible) wake()
    })

    resize()
    ro.observe(host)
    io.observe(host)
    host.addEventListener('pointerdown', onDown)
    document.addEventListener('visibilitychange', onVisibility)
    reduce.addEventListener('change', wake)
    wake()

    return () => {
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVisibility)
      reduce.removeEventListener('change', wake)
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div ref={hostRef} className={`relative isolate overflow-hidden ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      {children}
    </div>
  )
}
