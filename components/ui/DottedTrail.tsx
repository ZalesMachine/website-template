'use client'
// components/ui/DottedTrail.tsx
// Grilla de puntos que se enciende detrás del cursor, con una estela de color.
// Pensado para el fondo del hero.
//
// Adaptado de Hyperiux Vault (vía 21st.dev). Cambios para el template:
//  · los colores salen del tema: la estela va de --accent-secondary a
//    --accent-primary-strong, el fondo es --bg y los puntos son el color del
//    texto mezclado con el fondo. Cambiar la marca cambia la estela sola.
//  · es una capa detrás de la sección (como KineticGrid), no un contenedor de
//    altura de pantalla
//  · el puntero se escucha en la ventana y se recorta al rectángulo de la
//    sección: el contenido del hero está encima del canvas y se come los eventos
//  · con reduced motion o sin WebGL2, queda la grilla quieta (o nada)
//  · se pausa fuera de pantalla

import { useEffect, useRef, type ReactNode } from 'react'

const TRAIL = 48
const NODES = 18

const VERTEX = `#version 300 es
in vec2 aQuad;
void main() { gl_Position = vec4(aQuad, 0.0, 1.0); }`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uTrail[${TRAIL}];
uniform float uPresence;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uBackground;
uniform vec3 uDotColor;
uniform vec3 uActiveDotColor;
uniform float uSpacing;
uniform float uDotRadius;
uniform float uGlowRadius;
uniform float uHeadRadius;
uniform int uNodes;
out vec4 outColor;

float seg(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float l = dot(ab, ab);
  float t = l > 0.0001 ? clamp(dot(p - a, ab) / l, 0.0, 1.0) : 0.0;
  return distance(p, a + ab * t);
}
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
void main() {
  vec2 f = gl_FragCoord.xy;
  float ribbon = 1e9;
  float tintHead = 0.0;
  float tintW = 0.0;
  int last = uNodes - 1;
  for (int i = 0; i < ${TRAIL - 1}; i++) {
    if (i >= last) break;
    float head = float(i) / float(last);
    float d = seg(f, uTrail[i], uTrail[i + 1]);
    float th = uHeadRadius * mix(0.32, 1.0, pow(1.0 - head, 1.1));
    ribbon = min(ribbon, d - th);
    float st = 1.0 - smoothstep(th, th + uHeadRadius * 0.9, d);
    float rec = 0.02 + pow(1.0 - head, 8.0);
    float w = st * st * rec / (d * d + 400.0);
    tintHead += head * w;
    tintW += w;
  }
  float bh = tintW > 0.0 ? tintHead / tintW : 0.0;
  float hd = distance(f, uTrail[0]);
  float blob = hd - uHeadRadius;
  float bloom = (1.0 - smoothstep(0.0, uGlowRadius, hd)) * uPresence;
  float body = smin(ribbon, blob, uHeadRadius * 0.55);
  float edge = 1.0 - smoothstep(-uHeadRadius * 0.9, uHeadRadius * 0.95, body);
  float ink = clamp(pow(edge, 0.75) * uPresence + pow(bloom, 2.0) * 0.8, 0.0, 1.0);
  float lock = 1.0 - smoothstep(uHeadRadius * 0.1, uHeadRadius * 1.1, hd);
  float tilt = clamp((bh - 0.01) / 0.91, 0.0, 1.0) * 0.18 * (1.0 - lock);
  float rim = smoothstep(-uHeadRadius * 2.1, uHeadRadius * 1.5, body);
  vec3 tint = mix(uColorA, uColorB, clamp(tilt + rim, 0.0, 1.0));
  vec3 color = mix(uBackground, tint, ink * 0.85);
  vec2 cell = mod(f, uSpacing) - uSpacing * 0.5;
  float ds = uDotRadius * (1.0 + ink * 1.8);
  float dot = 1.0 - smoothstep(ds - 0.9, ds + 0.9, length(cell));
  color = mix(color, mix(uDotColor, uActiveDotColor, ink), dot);
  outColor = vec4(color, 1.0);
}`

type Rgb = [number, number, number]

/** Cualquier color CSS a RGB 0-1, pintándolo en un píxel. */
function toRgb(ctx: CanvasRenderingContext2D, css: string): Rgb {
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = 'black'
  ctx.fillStyle = css
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

export function DottedTrail({
  children,
  className = '',
  spacing = 34,
  dotRadius = 1.2,
  headRadius = 80,
  glowRadius = 300,
  follow = 0.22,
}: {
  children?: ReactNode
  className?: string
  spacing?: number
  dotRadius?: number
  headRadius?: number
  glowRadius?: number
  /** Qué tan rápido la estela alcanza al cursor, 0.02 a 1. */
  follow?: number
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: false })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
    }
    const vs = compile(gl.VERTEX_SHADER, VERTEX)
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT)
    if (!vs || !fs) return
    const program = gl.createProgram()!
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'aQuad')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u = (n: string) => gl.getUniformLocation(program, n)

    // Colores del tema
    const probe = document.createElement('canvas')
    probe.width = probe.height = 1
    const pctx = probe.getContext('2d', { willReadFrequently: true })!
    const css = getComputedStyle(document.documentElement)
    const v = (name: string) => css.getPropertyValue(name).trim()
    const bg = toRgb(pctx, v('--bg'))
    const heading = toRgb(pctx, v('--heading'))
    const dot: Rgb = [0, 1, 2].map((k) => bg[k] + (heading[k] - bg[k]) * 0.16) as Rgb
    gl.uniform3fv(u('uColorA'), toRgb(pctx, v('--accent-secondary')))
    gl.uniform3fv(u('uColorB'), toRgb(pctx, v('--accent-primary-strong')))
    gl.uniform3fv(u('uBackground'), bg)
    gl.uniform3fv(u('uDotColor'), dot)
    gl.uniform3fv(u('uActiveDotColor'), bg)
    gl.uniform1i(u('uNodes'), NODES)

    const trail = new Float32Array(TRAIL * 2)
    const pointer = { x: 0, y: 0 }
    const eased = { x: 0, y: 0 }
    let presence = 0
    let target = 0
    let seeded = false
    let dpr = 1
    let raf = 0
    let visible = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = host.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(r.width * dpr))
      canvas.height = Math.max(1, Math.round(r.height * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(u('uSpacing'), spacing * dpr)
      gl.uniform1f(u('uDotRadius'), dotRadius * dpr)
      gl.uniform1f(u('uHeadRadius'), headRadius * dpr)
      gl.uniform1f(u('uGlowRadius'), glowRadius * dpr)
    }

    const draw = () => {
      gl.uniform2fv(u('uTrail'), trail)
      gl.uniform1f(u('uPresence'), presence)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      target = inside ? 1 : 0
      pointer.x = (e.clientX - r.left) * dpr
      pointer.y = (r.bottom - e.clientY) * dpr
      if (!seeded) {
        for (let i = 0; i < TRAIL; i++) {
          trail[i * 2] = pointer.x
          trail[i * 2 + 1] = pointer.y
        }
        eased.x = pointer.x
        eased.y = pointer.y
        seeded = true
      }
    }

    const loop = () => {
      if (!visible) {
        raf = 0
        return
      }
      presence += (target - presence) * 0.08
      eased.x += (pointer.x - eased.x) * follow
      eased.y += (pointer.y - eased.y) * follow
      trail[0] = eased.x
      trail[1] = eased.y
      for (let i = 1; i < TRAIL; i++) {
        const k = i < NODES ? 0.45 : 1
        trail[i * 2] += (trail[(i - 1) * 2] - trail[i * 2]) * k
        trail[i * 2 + 1] += (trail[(i - 1) * 2 + 1] - trail[i * 2 + 1]) * k
      }
      draw()
      raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(host)
    resize()
    draw()

    if (reduce) {
      return () => {
        ro.disconnect()
        gl.deleteProgram(program)
      }
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(loop)
    })
    io.observe(host)
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
    }
  }, [spacing, dotRadius, headRadius, glowRadius, follow])

  return (
    <div ref={hostRef} className={`relative isolate overflow-hidden ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      {children}
    </div>
  )
}
