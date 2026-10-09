'use client'
// components/ui/CountUp.tsx
// Un número que cuenta desde cero cuando entra en pantalla.
//
// Existe porque los números son el argumento más fuerte de cualquier landing,
// y uno que se mueve obliga a mirarlo.
//
// EL VALOR ENTRA COMO STRING, ya formateado desde el config ("+18.000",
// "USD 1,2 M", "3 semanas"). Se descompone en prefijo, número y sufijo, se
// anima solo el número y se vuelve a armar. Así el config sigue siendo la
// única fuente del formato: si mañana un número lleva "mil millones" en vez de
// "M", no hay que tocar este archivo.
//
// Cuatro cosas que importan y son fáciles de hacer mal:
//  1. El HTML del servidor trae el valor FINAL. Es lo que indexan los
//     crawlers y leen los asistentes de IA, que no corren JavaScript: un cero
//     en el HTML inicial haría que el dato más importante del sitio no exista
//     para ellos.
//  2. Con movimiento reducido se queda en el valor final y no anima.
//  3. Arranca al entrar en pantalla y una sola vez. Contar mientras nadie
//     mira es animación desperdiciada; repetir en cada scroll, una molestia.
//  4. Los separadores salen del idioma (es-AR usa punto de miles y coma
//     decimal, en-US al revés). un cliente lo tenía clavado en es-AR, y en inglés
//     "1.5x" se leía como mil quinientos.

import { useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang } from '@/config/types'

const LOCALE: Record<Lang, string> = { es: 'es-AR', en: 'en-US' }

type Parsed = { prefix: string; target: number; suffix: string; decimals: number; grouped: boolean }

/** Los separadores del idioma, preguntados a Intl y no escritos a mano. */
function separators(locale: string): { group: string; decimal: string } {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6)
  return {
    group: parts.find((p) => p.type === 'group')?.value ?? ',',
    decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.',
  }
}

/** Separa "+18.000 plantas" en "+", 18000 y " plantas". null si no hay qué animar. */
function parse(value: string, sep: { group: string; decimal: string }): Parsed | null {
  const match = value.match(/^([^\d]*)(\d[\d.,]*)(.*)$/)
  if (!match) return null
  const [, prefix, digits, suffix] = match
  // Un sufijo con más dígitos ("24/7", "1 a 3") no es un número con unidad:
  // contar el primero solo daría un "0/7" sin sentido.
  if (/\d/.test(suffix)) return null

  const grouped = digits.includes(sep.group)
  const normalized = digits.split(sep.group).join('').replace(sep.decimal, '.')
  const target = Number.parseFloat(normalized)
  if (!Number.isFinite(target) || target === 0) return null
  const decimals = normalized.includes('.') ? (normalized.split('.')[1]?.length ?? 0) : 0
  return { prefix, target, suffix, decimals, grouped }
}

/** Vuelve a formatear igual que el original: con o sin separador de miles. */
function format(n: number, p: Parsed, sep: { group: string; decimal: string }): string {
  const [int, frac] = n.toFixed(p.decimals).split('.')
  const body = p.grouped ? int.replace(/\B(?=(\d{3})+(?!\d))/g, sep.group) : int
  return `${p.prefix}${frac ? `${body}${sep.decimal}${frac}` : body}${p.suffix}`
}

export function CountUp({
  value,
  lang,
  duration = 1600,
  animate = true,
  className = '',
}: {
  value: string
  lang: Lang
  /** Milisegundos. Más de dos segundos y el visitante ya scrolleó. */
  duration?: number
  /** false lo deja quieto en el valor, sin observar nada. */
  animate?: boolean
  className?: string
}) {
  const reduce = useReducedMotion()
  const sep = useMemo(() => separators(LOCALE[lang]), [lang])
  const parsed = useMemo(() => parse(value, sep), [value, sep])
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el || !parsed || !animate || reduce) {
      setDisplay(value)
      return
    }

    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          // easeOutCubic: arranca rápido y frena al final, que se lee como
          // "llegó a" y no como "sigue subiendo".
          const eased = 1 - (1 - progress) ** 3
          setDisplay(progress < 1 ? format(parsed.target * eased, parsed, sep) : value)
          if (progress < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [parsed, animate, reduce, duration, value, sep])

  // tabular-nums: con dígitos de ancho fijo el número no "tiembla" de ancho
  // mientras cuenta y no empuja la etiqueta de al lado.
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  )
}
