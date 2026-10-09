// lib/og.tsx
// La imagen de OpenGraph de cada URL, generada en build.
//
// Por qué generada y no un PNG subido a mano: es la imagen que se ve cuando
// alguien comparte el link en WhatsApp, LinkedIn o Slack, y sin ella el link
// aparece como un rectángulo vacío, que en esos canales mata el click. Un PNG a
// mano hay que rehacerlo cada vez que cambia un título; esto sale del config y
// del blog, así que no se puede desincronizar. Cada página tiene la suya.
//
// Sobre el CSS: ImageResponse soporta un subconjunto chico. Flexbox sí, grid no,
// y toda medida va en px. No es el lugar para reutilizar clases de Tailwind.
// Los colores salen del tema, igual que en el sitio.

import { ImageResponse } from 'next/og'
import { site } from '@/config/site.config'
import { theme } from '@/config/theme.config'
import type { Lang, SplitHeading } from '@/config/types'
import { getPost, reachablePosts } from '@/lib/blog'
import { LOCALES, isActiveLocale, pageIds, type PageId } from '@/lib/i18n'
import { CATALOG_PATH } from '@/lib/routes'
import { ogImageUrl, shortTitle } from '@/lib/seo'

export const OG_SIZE = { width: 1200, height: 630 }

function flatten(h: SplitHeading): string {
  return `${h.before}${h.highlight}${h.after ?? ''}`
}

/** Titular y bajada de una clave de OG ('home', 'blog', 'blog/<slug>', 'autor/<key>'). */
function textsFor(lang: Lang, key: string): { headline: string; description: string } | null {
  if (key in site.pages) {
    const p = site.pages[key as PageId]
    // El titular es el h1 de la página, no el <title>: el h1 es la promesa, y el
    // <title> suele repetir la marca que ya está en la barra de arriba.
    const hero = p.blocks[lang].find((b) => b.type === 'hero')
    return {
      headline: hero && 'heading' in hero ? flatten(hero.heading) : shortTitle(p.seo[lang].title),
      description: p.seo[lang].description,
    }
  }
  if (key === 'blog' && site.blog) {
    return { headline: flatten(site.blog.heading[lang]), description: site.blog.seo[lang].description }
  }
  if (key.startsWith('blog/')) {
    const post = getPost(lang, key.slice(5))
    return post ? { headline: post.title, description: post.description } : null
  }
  if (key.startsWith('autor/')) {
    const a = site.blog?.authors?.[key.slice(6)]
    return a ? { headline: a.name, description: a.role?.[lang] ?? '' } : null
  }
  if (key === CATALOG_PATH) return { headline: site.brand.name, description: site.identity[lang] }
  return null
}

/** Todas las claves de OG que existen, como "<lang>--<clave>.png". */
export function ogKeys(): string[] {
  const keys: string[] = []
  for (const lang of LOCALES) {
    const add = (k: string) => keys.push(ogImageUrl(lang, k).replace('/og/', ''))
    pageIds().forEach(add)
    if (site.blog) {
      add('blog')
      reachablePosts(lang).forEach((p) => add(`blog/${p.slug}`))
      Object.keys(site.blog.authors ?? {}).forEach((a) => add(`autor/${a}`))
    }
  }
  return keys
}

export function ogImage(file: string): ImageResponse | null {
  const m = file.match(/^(\w+)--(.+)\.png$/)
  if (!m) return null
  const lang = m[1] as Lang
  if (!isActiveLocale(lang)) return null
  const texts = textsFor(lang, m[2].replace(/~/g, '/'))
  if (!texts) return null

  const c = theme.colors
  const accent = c.primaryStrong ?? c.primary
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: c.background,
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 56, height: 8, background: accent }} />
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: c.tertiary }}>
            {site.brand.name}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 64, lineHeight: 1.1, fontWeight: 700, color: c.heading, maxWidth: 1000 }}>
            {texts.headline}
          </div>
          <div style={{ marginTop: 28, fontSize: 28, lineHeight: 1.35, color: c.muted, maxWidth: 940 }}>
            {texts.description}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: `2px solid ${c.border}`,
            paddingTop: 24,
            fontSize: 24,
            color: c.faint,
          }}
        >
          <span>{site.brand.domain}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  )
}
