// lib/theme-css.ts
// Convierte config/theme.config.ts en las variables CSS que consume globals.css.
//
// Existe para que los colores tengan UN solo lugar de verdad. La alternativa
// sería escribir los hex también en el CSS, y ahí empieza la deriva: alguien
// cambia el acento en el config, el sitio cambia a medias, y encontrar cuál de
// los dos manda lleva media hora.
//
// Las opacidades dependen del modo. Sobre negro, un borde de acento al 55% se
// ve sutil; sobre blanco, el mismo 55% grita. Por eso el modo claro baja casi
// todo a la mitad y la profundidad pasa de superficies más claras a sombras.

import { theme } from '@/config/theme.config'

/** Color (#rgb, #rrggbb o rgba()) a "r, g, b". */
export function rgbChannels(color: string): string {
  const rgba = color.match(/rgba?\(([^)]+)\)/)
  if (rgba) return rgba[1].split(',').slice(0, 3).map((s) => s.trim()).join(', ')
  let h = color.replace('#', '').trim()
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const n = Number.parseInt(h, 16)
  if (Number.isNaN(n) || h.length !== 6) return '0, 0, 0'
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`
}

export function alpha(color: string, a: number): string {
  return `rgba(${rgbChannels(color)}, ${a})`
}

export function themeCssVars(): string {
  const c = theme.colors
  const light = theme.mode === 'light'
  const strong = c.primaryStrong ?? c.primary
  // Las auras y bordes de acento en claro van a la mitad, más o menos.
  const k = light ? 0.5 : 1

  const vars: Record<string, string> = {
    '--bg': c.background,
    '--surface': c.surface,
    '--surface-solid': alpha(c.surface, light ? 1 : 0.92),
    '--line': c.border,
    '--line-strong': c.borderStrong,
    '--heading': c.heading,
    '--text': c.text,
    '--muted': c.muted,
    '--faint': c.faint,
    '--on-primary': c.onPrimary,
    '--danger': c.danger,
    '--success': c.success,

    '--accent-primary': c.primary,
    '--accent-primary-strong': strong,
    '--accent-secondary': c.secondary,
    '--accent-tertiary': c.tertiary,

    // Bordes de las tarjetas con degradado
    '--accent-primary-55': alpha(strong, 0.55 * k),
    '--accent-secondary-45': alpha(c.secondary, 0.45 * k),
    '--accent-tertiary-45': alpha(c.tertiary, 0.45 * k),

    // Auras de sección
    '--accent-primary-07': alpha(c.primary, 0.07 * (light ? 0.7 : 1)),
    '--accent-secondary-09': alpha(c.secondary, 0.09 * (light ? 0.6 : 1)),
    '--accent-tertiary-08': alpha(c.tertiary, 0.08 * (light ? 0.6 : 1)),

    // Resplandor de botones y puntos. Van acá y no como rgba literal en
    // accentClass porque si no, cambiar el acento dejaba el glow del color
    // anterior y no se notaba hasta mirar con detenimiento.
    '--accent-primary-22': alpha(strong, 0.22),
    '--accent-secondary-22': alpha(c.secondary, 0.22),
    '--accent-tertiary-22': alpha(c.tertiary, 0.22),

    // Profundidad. En oscuro la da el borde de color; en claro, la sombra.
    '--shadow-card': light
      ? `0 1px 2px ${alpha(c.heading, 0.06)}, 0 10px 30px ${alpha(c.heading, 0.08)}`
      : '0 12px 40px rgba(0, 0, 0, 0.5)',
    '--shadow-card-hover': light
      ? `0 2px 4px ${alpha(c.heading, 0.08)}, 0 18px 44px ${alpha(c.heading, 0.12)}`
      : '0 16px 48px rgba(0, 0, 0, 0.6)',
    // Textura de puntos: el color del texto a muy baja opacidad, así funciona
    // en los dos modos.
    '--dot-grid': alpha(c.heading, light ? 0.07 : 0.05),
    '--glass': alpha(c.background, 0.92),
    // Para lienzos (canvas) que necesitan el color en canales.
    '--heading-rgb': rgbChannels(c.heading),
    '--accent-primary-rgb': rgbChannels(strong),
    '--accent-secondary-rgb': rgbChannels(c.secondary),
    '--accent-tertiary-rgb': rgbChannels(c.tertiary),
  }

  return `:root{${Object.entries(vars)
    .map(([key, v]) => `${key}:${v}`)
    .join(';')}}`
}
