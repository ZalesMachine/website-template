// app/sitemap.ts
// Sitemap con hreflang, generado de las páginas y el blog.
//
// Reglas que se aplican solas:
//  · cada idioma se autorreferencia además de apuntar al otro. Un set
//    incompleto hace que Google descarte todas las relaciones.
//  · un post sin traducción no declara alternates: un alternate hacia una URL
//    que no existe invalida el set entero.
//  · fuera: páginas noindex, borradores y el catálogo de bloques.
//  · adentro: posts unlisted. No están en el índice del blog, pero se pueden
//    encontrar; esa es la diferencia con un borrador.

import type { MetadataRoute } from 'next'
import { site } from '@/config/site.config'
import { authorPath, blogEnabled, blogIndexPath, postLangs, postPath, reachablePosts } from '@/lib/blog'
import { LOCALES, pageAlternates, pageIds } from '@/lib/i18n'
import { url } from '@/lib/seo'

export const dynamic = 'force-static'

function languages(alts: Partial<Record<string, string>>) {
  const entries = Object.entries(alts).filter(([, v]) => v) as [string, string][]
  return entries.length > 1 ? { languages: Object.fromEntries(entries.map(([l, p]) => [l, url(p)])) } : undefined
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (site.seo.noindex) return []
  const out: MetadataRoute.Sitemap = []

  for (const id of pageIds()) {
    const p = site.pages[id]
    if (p.noindex) continue
    const alts = pageAlternates(id)
    for (const lang of LOCALES) {
      out.push({
        url: url(alts[lang]!),
        changeFrequency: 'monthly',
        priority: p.priority ?? (id === 'home' ? 1 : 0.7),
        alternates: languages(alts),
      })
    }
  }

  if (blogEnabled()) {
    const indexAlts = Object.fromEntries(LOCALES.map((l) => [l, blogIndexPath(l)]))
    for (const lang of LOCALES) {
      out.push({ url: url(blogIndexPath(lang)), changeFrequency: 'weekly', priority: 0.6, alternates: languages(indexAlts) })
      for (const post of reachablePosts(lang)) {
        const alts = Object.fromEntries(postLangs(post.slug).map((l) => [l, postPath(l, post.slug)]))
        out.push({
          url: url(postPath(lang, post.slug)),
          lastModified: post.updated ?? post.date,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: languages(alts),
        })
      }
      for (const key of Object.keys(site.blog?.authors ?? {})) {
        out.push({ url: url(authorPath(lang, key)), changeFrequency: 'monthly', priority: 0.3 })
      }
    }
  }
  return out
}
