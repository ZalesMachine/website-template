// lib/i18n.ts
// Idiomas, páginas y URLs.
//
// Esquema: el primer idioma de `site.locales` se sirve en la raíz y el resto
// bajo /<idioma>. Sub-path y no subdominio ni query param, porque es lo único
// que Google entiende bien para hreflang y lo que permite que las dos versiones
// acumulen autoridad juntas. Un sitio en español primero es `['es', 'en']` y no
// hay que mover ninguna carpeta.
//
// Detección: proxy.ts manda `/` → `/<segundo>` en la primera visita si el
// Accept-Language del browser es ese idioma. La cookie NEXT_LOCALE, que setea el
// switcher del header, siempre gana sobre la detección.
//
// Deliberadamente NO se usa geo-IP: alguien en Argentina puede querer el sitio
// en inglés, y Railway no expone headers de geo de todos modos.

import { site } from '@/config/site.config'
import type { Lang, PageDef, UiStrings } from '@/config/types'
import { uiDefaults } from '@/config/ui.config'

export type { Lang }

export const LOCALE_COOKIE = 'NEXT_LOCALE'

/** Idiomas activos, según site.config. */
export const LOCALES: Lang[] = site.locales

/** El idioma que se sirve en la raíz. */
export const DEFAULT_LOCALE: Lang = site.locales[0] ?? 'es'

/** true si el sitio es de un solo idioma: apaga el switcher y la detección. */
export const IS_MONOLINGUAL = site.locales.length === 1

export function isActiveLocale(lang: Lang): boolean {
  return LOCALES.includes(lang)
}

/** Prefijo de URL de un idioma. El default no lleva prefijo. */
export function localePrefix(lang: Lang): string {
  return lang === DEFAULT_LOCALE ? '' : `/${lang}`
}

/** La home de un idioma. */
export function localeHome(lang: Lang): string {
  return localePrefix(lang) || '/'
}

/** Une el prefijo del idioma con una ruta relativa ('' es la home). */
export function localized(lang: Lang, path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '')
  const full = `${localePrefix(lang)}${clean ? `/${clean}` : ''}`
  return full || '/'
}

/** Textos de interfaz de un idioma, con lo que el sitio pise en `site.ui`. */
export function ui(lang: Lang): UiStrings {
  return { ...uiDefaults[lang], ...(site.ui?.[lang] ?? {}) }
}

/** Reemplaza {clave} en un texto de interfaz. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''))
}

// ─── Páginas ────────────────────────────────────────────────────────────────

export type PageId = keyof typeof site.pages & string

export function pageIds(): PageId[] {
  return Object.keys(site.pages) as PageId[]
}

export function page(id: PageId): PageDef {
  return site.pages[id]
}

/** URL relativa de una página en un idioma. */
export function pagePath(id: PageId, lang: Lang): string {
  return localized(lang, site.pages[id].path[lang])
}

/** La página que corresponde a una ruta (sin prefijo de idioma), si existe. */
export function pageByPath(lang: Lang, path: string): PageId | undefined {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return pageIds().find((id) => site.pages[id].path[lang].replace(/^\/+|\/+$/g, '') === clean)
}

/** Las URLs de una página en cada idioma activo. Para hreflang y el switcher. */
export function pageAlternates(id: PageId): Partial<Record<Lang, string>> {
  return Object.fromEntries(LOCALES.map((l) => [l, pagePath(id, l)]))
}
