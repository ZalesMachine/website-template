'use client'
// components/ui/KineticGrid.tsx
// Malla que se deforma hacia el cursor y larga ondas al hacer click (un cliente,
// adaptada de un componente de 21st.dev).
//
// Lo que se cambió del original y por qué:
//
// 1. LOS COLORES SALEN DE LAS VARIABLES CSS del tema (--heading-rgb y
//    --accent-primary-rgb). El original traía hex escritos adentro, y la
//    versión de un cliente leía theme.config directo, que no se entera si un sitio
//    pisa la variable. Leyendo la variable, la malla es del mismo color que
//    todo lo demás, en oscuro y en claro.
//
// 2. NO PINTA EL FONDO. El canvas es transparente y la malla se apoya sobre el
//    aura que ya tiene la sección.
//
// 3. ESTÁ ATADA A SU CONTENEDOR, NO A LA VENTANA. El original era `fixed` y
//    escuchaba el mouse en `window`: la malla se veía a través de toda la
//    página y cada click en cualquier botón largaba una onda.
//
// 4. RESPETA devicePixelRatio. Sin esto, en retina las líneas salen borrosas.
//    No se ve en un monitor común, por eso es el bug más común de los fondos
//    en canvas.
//
// 5. SE FRENA fuera de pantalla y con la pestaña oculta. Un requestAnimationFrame
//    que corre para siempre es batería tirada en un notebook.
//
// 6. Con movimiento reducido dibuja un cuadro estático y no arranca el loop.

import { useEffect, useRef, type ReactNode } from 'react'

type Point = { x: number; y: number }
type Ripple = { x: number; y: number; radius: number; opacity: number; born: number }
type Rgb = { r: number; g: number; b: number }

const CELL_SIZE = 56
const INFLUENCE_RADIUS = 260
const MAX_WARP = 24
const DOT_SPACING = 28
const LERP_SPEED = 0.08
const NODE_BASE_RADIUS = 1.6
const NODE_ACTIVE_RADIUS = 3.2
const OFFSCREEN = -9999

/** "r, g, b" (lo que deja lib/theme-css.ts en las variables -rgb) a canales. */
function readRgb(el: Element, name: string): Rgb {
  const [r = 128, g = 128, b = 128] = getComputedStyle(el)
    .getPropertyValue(name)
    .split(',')
    .map((s) => Number.parseFloat(s))
    .filter((n) => Number.isFinite(n))
  return { r, g, b }
}

const lerpN = (a: number, b: number, t: number) => a + (b - a) * t

const rgba = ({ r, g, b }: Rgb, a: number) => `rgba(${r},${g},${b},${a.toFixed(3)})`

function lerpRgba(base: Rgb, active: Rgb, ba: number, aa: number, t: number) {
  return `rgba(${Math.round(lerpN(base.r, active.r, t))},${Math.round(lerpN(base.g, active.g, t))},${Math.round(
    lerpN(base.b, active.b, t),
  )},${lerpN(ba, aa, t).toFixed(3)})`
}

export function KineticGrid({ children, className = '' }: { children?: ReactNode; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!host || !canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse: Point = { x: OFFSCREEN, y: OFFSCREEN }
    let target: Point = { x: OFFSCREEN, y: OFFSCREEN }
    const ripples: Ripple[] = []
    let W = 0
    let H = 0
    let raf = 0
    let running = false

    // La paleta se resuelve una vez por tamaño y no por cuadro: getComputedStyle
    // 60 veces por segundo es caro. La línea en reposo es tinta muy diluida (una
    // hoja cuadriculada) y el acento es lo que "enciende" el cursor.
    let ink: Rgb = { r: 128, g: 128, b: 128 }
    let active: Rgb = ink
    const readPalette = () => {
      ink = readRgb(host, '--heading-rgb')
      active = readRgb(host, '--accent-primary-rgb')
    }

    const draw = (now: number) => {
      if (W === 0 || H === 0) return
      const cols = Math.max(2, Math.ceil(W / CELL_SIZE)) + 1
      const rows = Math.max(2, Math.ceil(H / CELL_SIZE)) + 1
      const cellW = W / (cols - 1)
      const cellH = H / (rows - 1)

      ctx.clearRect(0, 0, W, H)

      // Textura de puntos de fondo, en un solo path.
      ctx.fillStyle = rgba(ink, 0.05)
      ctx.beginPath()
      for (let x = DOT_SPACING / 2; x < W; x += DOT_SPACING) {
        for (let y = DOT_SPACING / 2; y < H; y += DOT_SPACING) {
          ctx.moveTo(x + 0.7, y)
          ctx.arc(x, y, 0.7, 0, Math.PI * 2)
        }
      }
      ctx.fill()

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        const age = (now - r.born) / 1000
        r.radius = Math.max(0, age * 400)
        r.opacity = Math.max(0, 1 - age * 1.2)
        if (r.opacity <= 0) ripples.splice(i, 1)
      }

      const pts: Point[][] = []
      const prox: number[][] = []

      for (let row = 0; row < rows; row++) {
        pts[row] = []
        prox[row] = []
        for (let col = 0; col < cols; col++) {
          const gx = col * cellW
          const gy = row * cellH

          // Anclaje de bordes: sin esto la malla se despega de los costados y
          // se ve el fondo entrando por debajo.
          const edge = 1.5
          const colPin = Math.min(col / edge, (cols - 1 - col) / edge, 1)
          const rowPin = Math.min(row / edge, (rows - 1 - row) / edge, 1)
          const pin = colPin * colPin * rowPin * rowPin

          const dx = gx - mouse.x
          const dy = gy - mouse.y
          const dist = Math.hypot(dx, dy)
          const proximity = Math.max(0, 1 - dist / INFLUENCE_RADIUS) * pin

          let rx = 0
          let ry = 0
          for (const r of ripples) {
            const diff = Math.hypot(gx - r.x, gy - r.y) - r.radius
            const waveWidth = 55
            if (Math.abs(diff) < waveWidth) {
              const strength = (1 - Math.abs(diff) / waveWidth) * r.opacity * 18 * pin
              const angle = Math.atan2(gy - r.y, gx - r.x)
              const sign = diff < 0 ? -1 : 1
              rx -= Math.cos(angle) * strength * sign
              ry -= Math.sin(angle) * strength * sign
            }
          }

          if (dist < INFLUENCE_RADIUS && dist > 0 && pin > 0) {
            const t = dist / INFLUENCE_RADIUS
            const eased = t < 0.01 ? 0 : (1 - t) * (1 - t) * Math.min(1, dist / 60)
            const amt = eased * MAX_WARP * pin
            const angle = Math.atan2(dy, dx)
            pts[row][col] = { x: gx - Math.cos(angle) * amt + rx, y: gy - Math.sin(angle) * amt + ry }
          } else {
            pts[row][col] = { x: gx + rx, y: gy + ry }
          }
          prox[row][col] = proximity
        }
      }

      const seg = (p1: Point, p2: Point, a: number, b: number) => {
        const avg = (a + b) / 2
        const t = avg * avg * (3 - 2 * avg)
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.strokeStyle = lerpRgba(ink, active, 0.09, 0.85, t)
        ctx.lineWidth = lerpN(0.8, 1.4, t)
        ctx.stroke()
      }

      ctx.lineCap = 'butt'
      for (let row = 0; row < rows; row++)
        for (let col = 0; col < cols - 1; col++) seg(pts[row][col], pts[row][col + 1], prox[row][col], prox[row][col + 1])
      for (let col = 0; col < cols; col++)
        for (let row = 0; row < rows - 1; row++) seg(pts[row][col], pts[row + 1][col], prox[row][col], prox[row + 1][col])

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const p = pts[row][col]
          const pr = prox[row][col]
          const t = pr * pr * (3 - 2 * pr)
          const r = lerpN(NODE_BASE_RADIUS, NODE_ACTIVE_RADIUS, t)

          if (t > 0.3) {
            const glowR = r + lerpN(0, 7, (t - 0.3) / 0.7)
            const grd = ctx.createRadialGradient(p.x, p.y, r * 0.5, p.x, p.y, glowR)
            grd.addColorStop(0, rgba(active, t * 0.28))
            grd.addColorStop(1, rgba(active, 0))
            ctx.beginPath()
            ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2)
            ctx.fillStyle = grd
            ctx.fill()
          }

          ctx.beginPath()
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
          ctx.fillStyle = lerpRgba(ink, active, 0.14, 1, t)
          ctx.fill()
        }
      }

      for (const r of ripples) {
        ctx.beginPath()
        ctx.arc(r.x, r.y, Math.max(0, r.radius), 0, Math.PI * 2)
        ctx.strokeStyle = rgba(active, r.opacity * 0.25)
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
    }

    // El canvas se dimensiona en pixeles de dispositivo y se escala por CSS.
    const resize = () => {
      const rect = host.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      W = rect.width
      H = rect.height
      readPalette()
      if (reduced || !running) draw(performance.now())
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    if (reduced) return () => ro.disconnect()

    // Coordenadas relativas al contenedor, no a la ventana: el hero no ocupa
    // la pantalla entera y la malla tiene que seguir alineada.
    const local = (e: PointerEvent): Point => {
      const rect = host.getBoundingClientRect()
      return { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onMove = (e: PointerEvent) => {
      target = local(e)
    }
    const onLeave = () => {
      target = { x: OFFSCREEN, y: OFFSCREEN }
    }
    const onDown = (e: PointerEvent) => {
      ripples.push({ ...local(e), radius: 0, opacity: 1, born: performance.now() })
    }

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)

    const loop = (now: number) => {
      mouse.x = lerpN(mouse.x, target.x, LERP_SPEED)
      mouse.y = lerpN(mouse.y, target.y, LERP_SPEED)
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // Se dibuja solo con el hero a la vista y la pestaña activa.
    let visible = false
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      if (visible && !document.hidden) start()
      else stop()
    })
    io.observe(host)
    const onVisibility = () => (document.hidden || !visible ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <div ref={hostRef} className={`relative isolate overflow-hidden ${className}`}>
      {/* aria-hidden: es textura, no información. */}
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      {children}
    </div>
  )
}
