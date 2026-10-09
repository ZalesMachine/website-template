// lib/blog.ts
// El blog, leído del filesystem.
//
// POR QUÉ ARCHIVOS Y NO UN CMS: los artículos los escribe el equipo con Claude
// Code, dentro del repo. Un CMS agregaría un servicio, una cuenta y un costo
// mensual para resolver "cómo publica alguien que no toca código", que acá no
// es el problema. El archivo ES la interfaz, y el historial de git es el de
// cada artículo.
//
// Cada artículo es content/blog/<slug>.<lang>.md. El idioma va en el nombre del
// archivo a propósito: el par de traducciones se ve de un vistazo en el
// directorio, y si falta una se nota sin abrir nada. Las dos traducciones
// comparten slug, así el switcher de idioma sabe adónde ir.
//
// Estados (frontmatter `status`):
//  · draft     → no se genera. No existe en ninguna URL.
//  · published → índice, sitemap, llms.txt.
//  · unlisted  → fuera del índice, pero accesible por URL y en el sitemap.
//    Sirve para una nota que se manda a un prospecto sin promocionarla.
//
// SOLO SERVIDOR. Corre en build time.

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { isActiveLocale, localized } from '@/lib/i18n'
import { plainText } from '@/lib/markdown'

const DIR = path.join(process.cwd(), 'content', 'blog')

export type PostStatus = 'draft' | 'published' | 'unlisted'

export type PostMeta = {
  slug: string
  lang: Lang
  title: string
  description: string
  /** Fecha de publicación, ISO (2026-10-09). */
  date: string
  /** Última actualización significativa. Opcional. */
  updated?: string
  status: PostStatus
  /** Agrupa notas relacionadas. Ver BlogConfig.clusters. */
  cluster?: string
  /** Clave del autor en BlogConfig.authors. */
  author?: string
  excerpt?: string
  /** URL de YouTube. La página pinta el reproductor; nunca un iframe en el .md. */
  video?: string
  /** Imagen de portada en /public. Opcional. */
  cover?: string
  readingMinutes: number
}

export type Post = PostMeta & { body: string }

/**
 * Frontmatter plano, parseado a mano.
 *
 * Se evita gray-matter (y js-yaml) porque el frontmatter acá es siempre un mapa
 * de clave y valor: un parser de YAML completo para eso es traer un compilador
 * para leer diez líneas. Los comentarios con # al final de la línea se ignoran.
 */
function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  if (!raw.startsWith('---')) return { data: {}, body: raw }
  const end = raw.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: raw }

  const data: Record<string, string> = {}
  for (const line of raw.slice(4, end).split('\n')) {
    if (/^\s*#/.test(line)) continue
    const i = line.indexOf(':')
    if (i === -1) continue
    const key = line.slice(0, i).trim()
    let value = line.slice(i + 1).trim()
    if (value.startsWith('"') || value.startsWith("'")) {
      const q = value[0]
      const close = value.indexOf(q, 1)
      value = close > 0 ? value.slice(1, close) : value.slice(1)
    } else {
      value = value.replace(/\s+#.*$/, '')
    }
    if (key) data[key] = value
  }
  return { data, body: raw.slice(end + 4).replace(/^\n+/, '') }
}

function readingMinutes(body: string): number {
  const words = plainText(body).split(' ').filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

function readPost(file: string): Post | null {
  const match = file.match(/^(.+)\.(en|es)\.md$/)
  if (!match) return null
  const [, slug, lang] = match as [string, string, Lang]
  const { data, body } = parseFrontmatter(readFileSync(path.join(DIR, file), 'utf8'))
  if (!data.title || !data.date) {
    throw new Error(`content/blog/${file}: falta title o date en el frontmatter`)
  }
  const status = (data.status ?? 'draft') as PostStatus
  if (!['draft', 'published', 'unlisted'].includes(status)) {
    throw new Error(`content/blog/${file}: status "${status}" no existe (draft, published o unlisted)`)
  }
  return {
    slug,
    lang,
    title: data.title,
    description: data.description ?? data.excerpt ?? '',
    date: data.date,
    updated: data.updated || undefined,
    status,
    cluster: data.cluster || undefined,
    author: data.author || undefined,
    excerpt: data.excerpt || undefined,
    video: data.video || undefined,
    cover: data.cover || undefined,
    readingMinutes: readingMinutes(body),
    body,
  }
}

let cache: Post[] | null = null

/** Todos los posts que existen en una URL (sin borradores), de todos los idiomas. */
function allPosts(): Post[] {
  if (cache) return cache
  if (!site.blog || !existsSync(DIR)) return (cache = [])
  cache = readdirSync(DIR)
    .map(readPost)
    .filter((p): p is Post => p !== null && p.status !== 'draft' && isActiveLocale(p.lang))
    .sort((a, b) => b.date.localeCompare(a.date))
  return cache
}

export function blogEnabled(): boolean {
  return Boolean(site.blog)
}

/** Posts que van al índice de un idioma: solo los publicados, más nuevo primero. */
export function listedPosts(lang: Lang): Post[] {
  return allPosts().filter((p) => p.lang === lang && p.status === 'published')
}

/** Posts accesibles por URL en un idioma: publicados y no listados. */
export function reachablePosts(lang: Lang): Post[] {
  return allPosts().filter((p) => p.lang === lang)
}

export function getPost(lang: Lang, slug: string): Post | undefined {
  return allPosts().find((p) => p.lang === lang && p.slug === slug)
}

/** Idiomas en los que existe un slug. Para hreflang: solo traducciones reales. */
export function postLangs(slug: string): Lang[] {
  return allPosts().filter((p) => p.slug === slug).map((p) => p.lang)
}

/** Hasta `n` posts del mismo cluster; si no alcanzan, completa con los más nuevos. */
export function relatedPosts(post: Post, n = 3): Post[] {
  const pool = listedPosts(post.lang).filter((p) => p.slug !== post.slug)
  const same = pool.filter((p) => post.cluster && p.cluster === post.cluster)
  const rest = pool.filter((p) => !same.includes(p))
  return [...same, ...rest].slice(0, n)
}

export function postsByAuthor(lang: Lang, author: string): Post[] {
  return listedPosts(lang).filter((p) => p.author === author)
}

// ─── URLs ───────────────────────────────────────────────────────────────────

export function blogBase(lang: Lang): string {
  return site.blog ? site.blog.path[lang].replace(/^\/+|\/+$/g, '') : 'blog'
}

export function blogIndexPath(lang: Lang): string {
  return localized(lang, blogBase(lang))
}

export function postPath(lang: Lang, slug: string): string {
  return localized(lang, `${blogBase(lang)}/${slug}`)
}

/** Segmento fijo de las páginas de autor, dentro del blog. */
export const AUTHOR_SEGMENT = 'autor'

export function authorPath(lang: Lang, key: string): string {
  return localized(lang, `${blogBase(lang)}/${AUTHOR_SEGMENT}/${key}`)
}

/** Fecha legible en el idioma del post. */
export function formatDate(iso: string, lang: Lang): string {
  const d = new Date(`${iso}T12:00:00Z`)
  return d.toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
