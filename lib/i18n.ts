// lib/i18n.ts
// Esquema de URLs: `/` es el idioma default y `/es` el segundo. Sub-path y no
// subdominio ni query param, porque es lo único que Google entiende bien para
// hreflang y lo que permite que las dos versiones acumulen autoridad juntas.
//
// Detección: el middleware manda `/` → `/es` en la primera visita si el
// Accept-Language del browser es español. La cookie NEXT_LOCALE, que setea el
// switcher del header, siempre gana sobre la detección.
//
// Deliberadamente NO se usa geo-IP: alguien en Argentina puede querer el sitio
// en inglés, y Railway no expone headers de geo de todos modos. El idioma del
// browser es una señal mejor que el país.

import { site } from '@/config/site.config'

export type Lang = 'en' | 'es'

export const LOCALE_COOKIE = 'NEXT_LOCALE'

/** Idiomas activos, según site.config. */
export const LOCALES = site.locales

/** El idioma que se sirve en la raíz. */
export const DEFAULT_LOCALE: Lang = site.locales[0] ?? 'en'

/** true si el sitio es de un solo idioma: apaga el switcher y la detección. */
export const IS_MONOLINGUAL = site.locales.length === 1

/** Prefijo de URL de un idioma. El default no lleva prefijo. */
export function localePath(lang: Lang): string {
  return lang === DEFAULT_LOCALE ? '' : `/${lang}`
}

/** La home de un idioma. */
export function localeHome(lang: Lang): string {
  return localePath(lang) || '/'
}

/** Contenido del sitio para un idioma. */
export function content(lang: Lang) {
  return site.content[lang]
}
