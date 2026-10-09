// lib/routes.ts
// Qué hay en cada URL.
//
// Todo el sitio sale de UNA ruta por idioma (app/(default)/[[...slug]] y
// app/(<idioma>)/<idioma>/[[...slug]]). Este archivo traduce los segmentos de
// la URL a qué renderizar: una página del config, el índice del blog, un post,
// la página de un autor o el catálogo de bloques.
//
// Por qué una sola ruta y no una carpeta por página: agregar una página es
// sumar una entrada en site.pages, sin crear archivos. un cliente lo hizo con una
// carpeta por página y cada página nueva eran tres archivos copiados; otro lo
// hizo con una ruta dinámica y una campaña nueva era una entrada de config. Ganó
// la segunda.
//
// Todo se genera en build (generateStaticParams + dynamicParams = false): una
// URL que no está acá es un 404, no un render en runtime.

import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import {
  AUTHOR_SEGMENT,
  authorPath,
  blogBase,
  blogEnabled,
  blogIndexPath,
  getPost,
  postLangs,
  postPath,
  reachablePosts,
} from '@/lib/blog'
import {
  DEFAULT_LOCALE,
  LOCALES,
  isActiveLocale,
  pageAlternates,
  pageByPath,
  pageIds,
  type PageId,
} from '@/lib/i18n'

/** Ruta del catálogo de bloques. Solo en el idioma de la raíz, siempre noindex. */
export const CATALOG_PATH = 'catalogo'

export type Resolved =
  | { kind: 'page'; id: PageId }
  | { kind: 'blog-index' }
  | { kind: 'post'; slug: string }
  | { kind: 'author'; key: string }
  | { kind: 'catalog' }

export function resolve(lang: Lang, segments: string[] = []): Resolved | null {
  if (!isActiveLocale(lang)) return null
  const joined = segments.map(decodeURIComponent).join('/')

  const id = pageByPath(lang, joined)
  if (id) return { kind: 'page', id }

  if (lang === DEFAULT_LOCALE && joined === CATALOG_PATH) return { kind: 'catalog' }

  if (blogEnabled() && segments[0] === blogBase(lang)) {
    if (segments.length === 1) return { kind: 'blog-index' }
    if (segments.length === 2 && getPost(lang, segments[1])) return { kind: 'post', slug: segments[1] }
    if (
      segments.length === 3 &&
      segments[1] === AUTHOR_SEGMENT &&
      site.blog?.authors?.[segments[2]]
    ) {
      return { kind: 'author', key: segments[2] }
    }
  }
  return null
}

/** Todas las URLs de un idioma, como arrays de segmentos. Para generateStaticParams. */
export function allSegments(lang: Lang): string[][] {
  if (!isActiveLocale(lang)) return []
  const split = (p: string) => p.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)

  const out: string[][] = pageIds().map((id) => split(site.pages[id].path[lang]))
  if (lang === DEFAULT_LOCALE) out.push([CATALOG_PATH])
  if (blogEnabled()) {
    const base = blogBase(lang)
    out.push([base])
    for (const p of reachablePosts(lang)) out.push([base, p.slug])
    for (const key of Object.keys(site.blog?.authors ?? {})) out.push([base, AUTHOR_SEGMENT, key])
  }
  return out
}

/** La URL de lo mismo en cada idioma en que existe. Para hreflang y el switcher. */
export function alternatesFor(r: Resolved): Partial<Record<Lang, string>> {
  switch (r.kind) {
    case 'page':
      return pageAlternates(r.id)
    case 'blog-index':
      return Object.fromEntries(LOCALES.map((l) => [l, blogIndexPath(l)]))
    case 'post':
      return Object.fromEntries(postLangs(r.slug).map((l) => [l, postPath(l, r.slug)]))
    case 'author':
      return Object.fromEntries(LOCALES.map((l) => [l, authorPath(l, r.key)]))
    case 'catalog':
      return {}
  }
}
