// lib/cta.ts
// UTM automáticos para landings de campaña.
//
// Una página con `utm` en su PageDef les suma esos parámetros a todos sus CTA
// marcados con `track: true`. Así el destino (un signup, un Calendly, un
// formulario de HubSpot) sabe de qué campaña vino cada click, sin que nadie
// arme las URLs a mano y se equivoque en una.
//
// Se resuelve una sola vez, recorriendo los bloques de la página antes de
// renderizarlos. Los componentes no se enteran: reciben un href ya armado.

import type { PageDef } from '@/config/types'

/** Atributos de un link externo: pestaña nueva y sin filtrar el opener. */
export function externalProps(external?: boolean) {
  return external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

/** Agrega los UTM a una URL http(s). Respeta los parámetros que ya tenga. */
export function withUtm(href: string, utm: NonNullable<PageDef['utm']>): string {
  if (!/^https?:\/\//.test(href)) return href
  try {
    const u = new URL(href)
    const entries: [string, string | undefined][] = [
      ['utm_source', utm.source],
      ['utm_medium', utm.medium],
      ['utm_campaign', utm.campaign],
      ['utm_content', utm.content],
      ['utm_term', utm.term],
    ]
    for (const [k, v] of entries) if (v && !u.searchParams.has(k)) u.searchParams.set(k, v)
    return u.toString()
  } catch {
    return href
  }
}

/**
 * Devuelve una copia de `value` con los UTM aplicados a todo objeto que tenga
 * `href` y `track: true`. Recorre a fondo, así sirve para cualquier bloque sin
 * listar a mano dónde hay CTAs.
 */
export function resolveTracking<T>(value: T, utm: PageDef['utm']): T {
  if (!utm) return value
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk)
    if (v && typeof v === 'object') {
      const o = v as Record<string, unknown>
      const out: Record<string, unknown> = {}
      for (const [k, val] of Object.entries(o)) out[k] = walk(val)
      if (o.track === true && typeof o.href === 'string') out.href = withUtm(o.href, utm)
      return out
    }
    return v
  }
  return walk(value) as T
}
