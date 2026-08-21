// lib/theme-css.ts
// Convierte config/theme.config.ts en las variables CSS que consume globals.css.
//
// Existe para que los colores tengan UN solo lugar de verdad. La alternativa
// sería escribir los hex también en el CSS, y ahí empieza la deriva: alguien
// cambia el acento en el config, el sitio cambia a medias, y encontrar cuál de
// los dos manda lleva media hora.

import { theme } from '@/config/theme.config'

/** hex (#rgb o #rrggbb) a "r, g, b". */
function rgbChannels(hex: string): string {
  let h = hex.replace('#', '').trim()
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = Number.parseInt(h, 16)
  if (Number.isNaN(n) || h.length !== 6) return '0, 0, 0'
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`
}

function alpha(hex: string, a: number): string {
  return `rgba(${rgbChannels(hex)}, ${a})`
}

/**
 * Las variables que usa globals.css. Las opacidades están precalculadas porque
 * color-mix() todavía no tiene soporte parejo y un fallback silencioso acá
 * significa un borde invisible.
 */
export function themeCssVars(): string {
  const c = theme.colors
  const vars: Record<string, string> = {
    '--bg': c.background,
    '--surface': c.surface,
    '--surface-solid': alpha(c.surface, 0.92),
    '--line': c.border,
    '--text': c.text,
    '--muted': c.muted,
    '--faint': c.faint,

    '--accent-primary': c.primary,
    '--accent-secondary': c.secondary,
    '--accent-tertiary': c.tertiary,

    // Bordes de las tarjetas con degradado
    '--accent-primary-55': alpha(c.primary, 0.55),
    '--accent-secondary-45': alpha(c.secondary, 0.45),
    '--accent-tertiary-45': alpha(c.tertiary, 0.45),

    // Auras de sección
    '--accent-primary-07': alpha(c.primary, 0.07),
    '--accent-secondary-09': alpha(c.secondary, 0.09),
    '--accent-tertiary-08': alpha(c.tertiary, 0.08),

    // Resplandor de botones y puntos. Van acá y no como rgba literal en
    // accentClass porque si no, cambiar el acento dejaba el glow del color
    // anterior y no se notaba hasta mirar con detenimiento.
    '--accent-primary-22': alpha(c.primary, 0.22),
    '--accent-secondary-22': alpha(c.secondary, 0.22),
    '--accent-tertiary-22': alpha(c.tertiary, 0.22),
  }

  return `:root{${Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(';')}}`
}
