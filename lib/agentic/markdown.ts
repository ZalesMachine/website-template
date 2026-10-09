// lib/agentic/markdown.ts
// Cualquier URL del sitio, en Markdown. Lo sirve app/md cuando un agente pide
// `Accept: text/markdown` (ver proxy.ts).
//
// Las páginas se convierten recorriendo sus bloques de forma genérica: un
// SplitHeading es un título, un string es un párrafo, una lista de objetos es
// una lista. Así un bloque nuevo sale en Markdown sin escribir nada, y lo que
// lee un agente es exactamente el contenido del config, no una versión aparte
// que se desincroniza.

import { site } from '@/config/site.config'
import type { Block, Lang } from '@/config/types'
import { blogIndexPath, getPost, listedPosts, postPath } from '@/lib/blog'
import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n'
import { resolve } from '@/lib/routes'
import { url } from '@/lib/seo'

type Obj = Record<string, unknown>

const isHeading = (v: unknown): v is { before: string; highlight: string; after?: string } =>
  !!v && typeof v === 'object' && 'highlight' in (v as Obj) && 'before' in (v as Obj)

const flat = (h: { before: string; highlight: string; after?: string }) => `${h.before}${h.highlight}${h.after ?? ''}`

/** Campos que no son contenido: rutas de archivos, estilos, flags. */
const SKIP = new Set([
  'type', 'id', 'accent', 'icon', 'src', 'photo', 'logo', 'image', 'variant', 'background',
  'featured', 'external', 'track', 'placeholder', 'width', 'height', 'visual', 'layout', 'columns',
  'map', 'thumbnail', 'poster', 'images', 'partners', 'asPageTitle', 'animate', 'stagger', 'pin', 'highlight',
])

/** Campos que nombran un item de lista, en orden de preferencia. */
const TITLE_KEYS = ['title', 'name', 'label', 'q', 'heading', 'value']

function itemLine(item: unknown): string {
  if (typeof item === 'string') return `- ${item}`
  if (!item || typeof item !== 'object') return ''
  const o = item as Obj
  if (typeof o.value === 'string' && typeof o.label === 'string') return `- **${o.value}** ${o.label}`
  if (typeof o.href === 'string' && typeof o.label === 'string') return `- [${o.label}](${absolute(o.href)})`
  const titleKey = TITLE_KEYS.find((k) => typeof o[k] === 'string' || isHeading(o[k]))
  const title = titleKey ? (isHeading(o[titleKey]) ? flat(o[titleKey] as never) : String(o[titleKey])) : ''
  const rest = Object.entries(o)
    .filter(([k, v]) => k !== titleKey && !SKIP.has(k) && (typeof v === 'string' || Array.isArray(v)))
    .map(([, v]) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string').join('; ') : String(v)))
    .filter(Boolean)
    .join(' ')
  return title ? `- **${title}**${rest ? `: ${rest}` : ''}` : rest ? `- ${rest}` : ''
}

function absolute(href: string): string {
  return href.startsWith('/') ? url(href) : href
}

function blockToMarkdown(block: Block): string {
  const out: string[] = []
  const walk = (o: Obj, depth: number) => {
    for (const [k, v] of Object.entries(o)) {
      if (SKIP.has(k) || v == null) continue
      if (isHeading(v)) out.push(`${'#'.repeat(Math.min(depth, 4))} ${flat(v)}`)
      else if (typeof v === 'string') {
        if (k === 'href') continue
        out.push(k === 'eyebrow' ? `*${v}*` : v)
      } else if (Array.isArray(v)) {
        const lines = v.map(itemLine).filter(Boolean)
        if (lines.length) out.push(lines.join('\n'))
      } else if (typeof v === 'object') {
        const obj = v as Obj
        if (typeof obj.href === 'string' && typeof obj.label === 'string') {
          out.push(`[${obj.label}](${absolute(obj.href)})`)
        } else walk(obj, depth + 1)
      }
    }
  }
  walk(block as unknown as Obj, block.type === 'hero' ? 1 : 2)
  return out.join('\n\n')
}

/** Markdown de una ruta pública ("/", "/es/blog/x"). null si no existe. */
export function routeMarkdown(pathname: string): { lang: Lang; body: string } | null {
  const segments = pathname.split('/').filter(Boolean)
  const lang = (LOCALES.find((l) => l !== DEFAULT_LOCALE && segments[0] === l) ?? DEFAULT_LOCALE) as Lang
  const rest = lang === DEFAULT_LOCALE ? segments : segments.slice(1)
  const r = resolve(lang, rest)
  if (!r || r.kind === 'catalog') return null

  const header = `> ${site.brand.name}: ${site.identity[lang]}\n> ${url(pathname)}\n\n`

  if (r.kind === 'page') {
    const p = site.pages[r.id]
    if (p.noindex) return null
    return { lang, body: header + p.blocks[lang].map(blockToMarkdown).join('\n\n') + '\n' }
  }
  if (r.kind === 'blog-index') {
    const b = site.blog!
    const posts = listedPosts(lang)
      .map((p) => `- [${p.title}](${url(postPath(lang, p.slug))}): ${p.description}`)
      .join('\n')
    return { lang, body: `${header}# ${flat(b.heading[lang])}\n\n${posts}\n` }
  }
  if (r.kind === 'post') {
    const post = getPost(lang, r.slug)!
    return {
      lang,
      body: `${header}# ${post.title}\n\n*${post.date}*\n\n${post.body}\n\n[${url(blogIndexPath(lang))}](${url(blogIndexPath(lang))})\n`,
    }
  }
  const a = site.blog!.authors![r.key]
  return { lang, body: `${header}# ${a.name}\n\n${a.role?.[lang] ?? ''}\n\n${a.bio?.[lang] ?? ''}\n` }
}
