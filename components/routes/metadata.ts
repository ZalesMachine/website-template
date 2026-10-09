// components/routes/metadata.ts
// Metadata de cualquier URL resuelta. Usa lib/seo para armarla.

import type { Metadata } from 'next'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { authorPath, blogIndexPath, getPost, postPath } from '@/lib/blog'
import { CATALOG_PATH, alternatesFor, type Resolved } from '@/lib/routes'
import { buildMetadata, pageMetadata } from '@/lib/seo'

export function routeMetadata(lang: Lang, r: Resolved): Metadata {
  const alternates = alternatesFor(r)
  switch (r.kind) {
    case 'page':
      return pageMetadata(r.id, lang, alternates)
    case 'blog-index': {
      const seo = site.blog!.seo[lang]
      return buildMetadata({ lang, path: blogIndexPath(lang), ...seo, alternates, ogKey: 'blog' })
    }
    case 'post': {
      const post = getPost(lang, r.slug)!
      return buildMetadata({
        lang,
        path: postPath(lang, r.slug),
        title: post.title,
        description: post.description,
        alternates,
        ogKey: `blog/${r.slug}`,
        type: 'article',
        publishedTime: post.date,
        modifiedTime: post.updated ?? post.date,
        // Un post no listado se puede indexar: está en el sitemap a propósito.
      })
    }
    case 'author': {
      const a = site.blog!.authors![r.key]
      return buildMetadata({
        lang,
        path: authorPath(lang, r.key),
        title: `${a.name} · ${site.brand.name}`,
        description: a.bio?.[lang] ?? a.name,
        alternates,
        ogKey: `autor/${r.key}`,
      })
    }
    case 'catalog':
      return buildMetadata({
        lang,
        path: `/${CATALOG_PATH}`,
        title: `Catálogo de bloques · ${site.brand.name}`,
        description: 'Todos los bloques del template con contenido de ejemplo.',
        alternates: {},
        ogKey: 'catalogo',
        noindex: true,
      })
  }
}
