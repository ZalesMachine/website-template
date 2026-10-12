'use client'
// components/ui/LiquidMetalButton.tsx
// Botón con aro de metal líquido (shader de @paper-design/shaders).
//
// Adaptado de 21st.dev. Cambios para el template:
//  · es un link (<a>) con el Cta del config, no un <button> con onClick: los
//    CTA del sitio navegan, y un link se puede abrir en otra pestaña
//  · el ancho sale del texto, no de 142px fijos
//  · el metal se tiñe con el primary del tema (u_colorTint), así cada marca tiene
//    su metal sin tocar el componente
//  · la librería se importa dinámica y el shader se pausa fuera de pantalla
//  · con reduced motion el metal queda quieto (speed 0)
//  · sin WebGL queda un aro del color primary: el botón nunca desaparece

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { externalProps } from '@/lib/cta'
import type { Cta } from '@/config/types'

export function LiquidMetalButton({ cta, className = '', compact = false }: { cta: Cta; className?: string; compact?: boolean }) {
  const shaderRef = useRef<HTMLSpanElement>(null)
  const mountRef = useRef<{ setSpeed?: (n: number) => void; dispose?: () => void } | null>(null)
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([])
  const rippleId = useRef(0)
  const reduce = useRef(false)

  useEffect(() => {
    const host = shaderRef.current
    if (!host) return
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let io: IntersectionObserver | undefined

    import('@paper-design/shaders')
      .then(({ ShaderMount, liquidMetalFragmentShader, getShaderColorFromString }) => {
        if (disposed) return
        const tint = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim()
        const mount = new ShaderMount(
          host,
          liquidMetalFragmentShader,
          {
            u_colorBack: [0, 0, 0, 0],
            u_colorTint: getShaderColorFromString(tint),
            u_image: undefined,
            u_repetition: 4,
            u_softness: 0.5,
            u_shiftRed: 0.3,
            u_shiftBlue: 0.3,
            u_distortion: 0,
            u_contour: 0,
            u_angle: 45,
            u_shape: 1,
            u_isImage: false,
            u_fit: 0,
            u_scale: 8,
            u_rotation: 0,
            u_originX: 0.5,
            u_originY: 0.5,
            u_offsetX: 0.1,
            u_offsetY: -0.1,
            u_worldWidth: 0,
            u_worldHeight: 0,
          },
          undefined,
          reduce.current ? 0 : 0.6,
        )
        mountRef.current = mount as unknown as typeof mountRef.current
        io = new IntersectionObserver(([e]) => {
          if (!reduce.current) mount.setSpeed(e.isIntersecting ? 0.6 : 0)
        })
        io.observe(host)
      })
      .catch(() => {
        // Sin WebGL: queda el aro de color de abajo.
      })

    return () => {
      disposed = true
      io?.disconnect()
      mountRef.current?.dispose?.()
      mountRef.current = null
    }
  }, [])

  const speed = (n: number) => {
    if (!reduce.current) mountRef.current?.setSpeed?.(n)
  }

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    speed(2.4)
    window.setTimeout(() => speed(1), 300)
    const r = e.currentTarget.getBoundingClientRect()
    const ripple = { x: e.clientX - r.left, y: e.clientY - r.top, id: rippleId.current++ }
    setRipples((p) => [...p, ripple])
    window.setTimeout(() => setRipples((p) => p.filter((x) => x.id !== ripple.id)), 600)
  }

  return (
    <a
      href={cta.href}
      {...externalProps(cta.external)}
      onClick={onClick}
      onMouseEnter={() => speed(1)}
      onMouseLeave={() => speed(0.6)}
      className={`group/metal relative isolate inline-flex shrink-0 overflow-hidden rounded-full p-[2px] shadow-[0_8px_30px_var(--accent-primary-22)] transition-transform active:scale-[0.98] ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-primary-strong" />
      <span ref={shaderRef} aria-hidden="true" className="metal-shader absolute inset-0 -z-10 overflow-hidden rounded-full" />
      <span
        className={`relative flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-surface to-background font-semibold text-primary transition-colors group-hover/metal:text-heading ${
          compact ? 'min-h-[40px] px-4 text-sm' : 'min-h-[48px] px-6 text-sm'
        }`}
      >
        {cta.label}
      </span>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="metal-ripple pointer-events-none absolute h-5 w-5 rounded-full"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </a>
  )
}
