// lib/seo.ts
// Metadata y datos estructurados, centralizados. Ninguna página escribe su
// metadata a mano: es lo que evita que dentro de tres páginas haya dos títulos
// iguales o un canonical apuntando al lugar equivocado.
//
// Lo que está resuelto acá y suele quedar mal cuando se hace a mano:
//  · metadataBase, sin el cual Next emite canonicals relativos que Google ignora
//  · canonical propio por página y por idioma
//  · hreflang con auto-referencia y x-default; un alternate roto invalida el
//    set completo, así que solo se declaran traducciones que existen
//  · OpenGraph y Twitter con una imagen por página (app/og), que es lo que
//    decide si un link compartido muestra imagen o un rectángulo vacío
//  · el escapado del JSON-LD, que es un vector de XSS real
//
// Regla de los datos estructurados: un valor que no está confirmado NO se pone.
// Ni placeholder, ni "a completar". Un schema con datos falsos es peor que uno
// incompleto, porque Google y los modelos de IA lo toman como verdad.

import type { Metadata } from 'next'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { DEFAULT_LOCALE, LOCALES, localeHome, pagePath, type PageId } from '@/lib/i18n'

export const BASE = `https://${site.brand.domain}`

/** URL absoluta de una ruta relativa. Sin barra final, salvo la raíz. */
export function url(path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`
  return p === '/' ? BASE : `${BASE}${p.replace(/\/$/, '')}`
}

const OG_LOCALE: Record<Lang, string> = { es: 'es_AR', en: 'en_US' }

/** La imagen de OG de una ruta, generada por app/og/[key]/route.tsx. */
export function ogImageUrl(lang: Lang, key: string): string {
  return `/og/${lang}--${key.replace(/\//g, '~') || 'home'}.png`
}

/**
 * Metadata completa de cualquier URL del sitio.
 *
 * `alternates` son las URLs de lo mismo en cada idioma en que existe. El
 * x-default apunta al idioma de la raíz: es lo que Google muestra cuando el
 * idioma del usuario no es ninguno de los declarados.
 */
export function buildMetadata({
  lang,
  path,
  title,
  description,
  alternates,
  ogKey,
  noindex,
  type = 'website',
  publishedTime,
  modifiedTime,
}: {
  lang: Lang
  path: string
  title: string
  description: string
  alternates: Partial<Record<Lang, string>>
  ogKey: string
  noindex?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}): Metadata {
  const languages: Record<string, string> = {}
  for (const l of LOCALES) if (alternates[l]) languages[l] = url(alternates[l])
  if (Object.keys(languages).length > 1 && alternates[DEFAULT_LOCALE]) {
    languages['x-default'] = url(alternates[DEFAULT_LOCALE])
  }
  const image = { url: ogImageUrl(lang, ogKey), width: 1200, height: 630, alt: title }
  const hidden = noindex || site.seo.noindex

  return {
    metadataBase: new URL(BASE),
    title,
    description,
    alternates: {
      canonical: url(path),
      ...(Object.keys(languages).length > 1 ? { languages } : {}),
    },
    ...(hidden ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url: url(path),
      siteName: site.brand.name,
      type,
      locale: OG_LOCALE[lang],
      images: [image],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

/** Metadata de una página del config. */
export function pageMetadata(id: PageId, lang: Lang, alternates: Partial<Record<Lang, string>>): Metadata {
  const p = site.pages[id]
  return buildMetadata({
    lang,
    path: pagePath(id, lang),
    title: p.seo[lang].title,
    description: p.seo[lang].description,
    alternates,
    ogKey: id,
    noindex: p.noindex,
  })
}

// ─── JSON-LD ────────────────────────────────────────────────────────────────

const ORG_ID = `${BASE}/#organization`

/**
 * La organización. Va solo en la home: repetirla en cada página no suma y
 * agranda el HTML. Las demás páginas la referencian por @id.
 *
 * Sobre `schemaType`: LocalBusiness pide dirección física y horarios, así que
 * usarlo sin local es declarar algo falso. Para servicios sin local,
 * Organization es lo correcto aunque parezca menos específico.
 */
export function organizationJsonLd(lang: Lang) {
  const b = site.brand
  const c = site.contact
  const sameAs = Object.values(b.social ?? {}).filter(Boolean) as string[]
  const offers = site.offers?.[lang] ?? []

  return {
    '@context': 'https://schema.org',
    '@type': site.seo.schemaType ?? 'Organization',
    '@id': ORG_ID,
    name: b.name,
    ...(b.legalName ? { legalName: b.legalName } : {}),
    url: BASE,
    logo: url(b.logo),
    description: site.identity[lang],
    ...(sameAs.length ? { sameAs } : {}),
    ...(b.foundingYear ? { foundingDate: String(b.foundingYear) } : {}),
    ...(b.founders?.length
      ? {
          founder: b.founders.map((f) => ({
            '@type': 'Person',
            name: f.name,
            ...(f.jobTitle ? { jobTitle: f.jobTitle } : {}),
            ...(f.url ? { sameAs: [f.url] } : {}),
          })),
        }
      : {}),
    ...(site.topics?.[lang]?.length ? { knowsAbout: site.topics[lang] } : {}),
    ...(c.areaServed?.length ? { areaServed: c.areaServed } : {}),
    ...(c.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: c.address.street,
            addressLocality: c.address.city,
            ...(c.address.region ? { addressRegion: c.address.region } : {}),
            ...(c.address.postalCode ? { postalCode: c.address.postalCode } : {}),
            addressCountry: c.address.country,
          },
        }
      : {}),
    ...(c.phone ? { telephone: c.phone } : {}),
    email: c.email,
    contactPoint: {
      '@type': 'ContactPoint',
      email: c.email,
      ...(c.phone ? { telephone: c.phone } : {}),
      contactType: 'sales',
      availableLanguage: LOCALES,
    },
    ...(b.license
      ? {
          identifier: {
            '@type': 'PropertyValue',
            name: b.license.authority,
            value: b.license.number,
          },
        }
      : {}),
    ...(offers.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: b.name,
            itemListElement: offers.map((o) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: o.name,
                description: o.description,
                ...(o.path ? { url: url(o.path) } : {}),
              },
            })),
          },
        }
      : {}),
  }
}

/** WebSite, para que Google asocie el nombre del sitio al dominio. Solo en la home. */
export function websiteJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    url: url(localeHome(lang)),
    name: site.brand.name,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
  }
}

/**
 * FAQPage. UNO por URL: si una página tiene dos bloques de FAQ, las preguntas
 * se juntan en un solo schema (lo hace components/PageView.tsx). Dos FAQPage
 * en la misma URL es un error que Search Console marca.
 *
 * Google retiró el rich result de FAQ (2026-05-07), así que esto no pinta nada
 * en el buscador. Se sigue poniendo porque los asistentes de IA lo leen para
 * citar respuestas, y ese es hoy el canal que crece.
 */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

/** Migas de pan. Va en toda página que no sea la home. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: url(it.path),
    })),
  }
}

/** ID de un video de YouTube a partir de cualquiera de sus formatos de URL. */
export function youtubeId(href: string): string | null {
  const m = href.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m ? m[1] : null
}

/**
 * Serializa un objeto para meterlo en un <script type="application/ld+json">.
 *
 * SEGURIDAD: el escapado de `<` no es decorativo. Si un dato del schema trae un
 * `</script>`, cierra la etiqueta y lo que sigue se ejecuta como JS.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** El título corto de una página: lo que va antes del primer "·" o "|". */
export function shortTitle(title: string): string {
  return title.split(/\s[·|]\s/)[0].trim()
}
