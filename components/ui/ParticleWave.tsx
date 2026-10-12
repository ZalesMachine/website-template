'use client'
// components/ui/ParticleWave.tsx
// Una malla de partículas que ondula en 3D, detrás de una sección.
//
// Adaptado de un componente de 21st.dev. Cambios para el template:
//  · three se importa dinámico dentro del efecto: no entra al bundle de las
//    páginas que no usan este fondo
//  · fondo transparente (alpha) en vez de pintar negro o blanco: toma el fondo
//    de la sección, sirve en claro y oscuro
//  · el color sale del tema (--accent-primary-rgb)
//  · mide su contenedor, no la ventana
//  · se pausa fuera de pantalla y con la pestaña oculta; con reduced motion
//    pinta un cuadro quieto
//  · puntos redondos (gl_PointCoord) y una malla más chica en mobile

import { useEffect, useRef, type ReactNode } from 'react'

const VERTEX = `
  attribute float scale;
  uniform float uTime;
  void main() {
    vec3 p = position;
    float s = scale;
    p.y += (sin(p.x + uTime) * 0.5) + (cos(p.y + uTime) * 0.1) * 2.0;
    p.x += (sin(p.y + uTime) * 0.5);
    s += (sin(p.x + uTime) * 0.5) + (cos(p.y + uTime) * 0.1) * 2.0;
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = s * 15.0 * (1.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const FRAGMENT = `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, uOpacity * (1.0 - smoothstep(0.3, 0.5, d)));
  }
`

export function ParticleWave({
  children,
  className = '',
  opacity = 0.55,
  speed = 0.03,
}: {
  children?: ReactNode
  className?: string
  /** Opacidad de cada punto, de 0 a 1. */
  opacity?: number
  /** Avance de la onda por cuadro. */
  speed?: number
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    let disposed = false
    let cleanup = () => {}

    import('three').then((THREE) => {
      if (disposed) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const [r, g, b] = (getComputedStyle(document.documentElement).getPropertyValue('--accent-primary-rgb') || '128, 128, 128')
        .split(',')
        .map((n) => Number(n.trim()) / 255)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, 1, 0.01, 1000)
      camera.position.set(0, 6, 5)
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      } catch {
        return // sin WebGL, la sección queda con su fondo normal
      }
      renderer.setClearColor(0x000000, 0)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

      const mobile = window.innerWidth < 768
      const amount = mobile ? 90 : 160
      const gap = 0.3
      const positions = new Float32Array(amount * amount * 3)
      const scales = new Float32Array(amount * amount).fill(1)
      let i = 0
      for (let ix = 0; ix < amount; ix++) {
        for (let iy = 0; iy < amount; iy++) {
          positions[i] = ix * gap - (amount * gap) / 2
          positions[i + 1] = 0
          positions[i + 2] = iy * gap - (amount * gap) / 2
          i += 3
        }
      }
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1))
      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Vector3(r, g, b) },
          uOpacity: { value: opacity },
        },
      })
      const points = new THREE.Points(geometry, material)
      scene.add(points)

      const resize = () => {
        const rect = host.getBoundingClientRect()
        renderer.setSize(rect.width, rect.height, false)
        camera.aspect = rect.width / Math.max(rect.height, 1)
        camera.updateProjectionMatrix()
        camera.lookAt(scene.position)
        renderer.render(scene, camera)
      }

      let raf = 0
      let visible = false
      const loop = () => {
        material.uniforms.uTime.value += speed
        renderer.render(scene, camera)
        raf = requestAnimationFrame(loop)
      }
      const start = () => {
        if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop)
      }
      const stop = () => {
        cancelAnimationFrame(raf)
        raf = 0
      }

      const ro = new ResizeObserver(resize)
      ro.observe(host)
      resize()
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting
        if (visible) start()
        else stop()
      })
      io.observe(host)
      const onVisibility = () => (document.hidden ? stop() : start())
      document.addEventListener('visibilitychange', onVisibility)

      cleanup = () => {
        stop()
        ro.disconnect()
        io.disconnect()
        document.removeEventListener('visibilitychange', onVisibility)
        geometry.dispose()
        material.dispose()
        renderer.dispose()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [opacity, speed])

  return (
    <div ref={hostRef} className={`relative isolate overflow-hidden ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      {children}
    </div>
  )
}
