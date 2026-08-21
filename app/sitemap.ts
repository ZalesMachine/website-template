// app/sitemap.ts
// Sitemap con hreflang.
//
// Cada entrada declara sus alternates, y ahí está el detalle que se suele
// pasar: cada idioma tiene que autorreferenciarse además de apuntar al otro. Un
// set incompleto hace que Google descarte todas las relaciones, no solo la que
// falta, y el sitio queda sin señal de idioma.

import type { MetadataRoute } from 'next'
import { site } from '@/config/site.config'
import { DEFAULT_LOCALE } from '@/lib/i18n'
import { url } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    site.locales.map((l) => [l, url(l === DEFAULT_LOCALE ? '/' : `/${l}`)]),
  )

  return site.locales.map((lang) => ({
    url: url(lang === DEFAULT_LOCALE ? '/' : `/${lang}`),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: lang === DEFAULT_LOCALE ? 1 : 0.9,
    alternates: { languages },
  }))
}
