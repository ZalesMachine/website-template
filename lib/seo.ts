// lib/seo.ts
// Metadata y datos estructurados, centralizados. Toda página que se agregue
// debería sacar su metadata de acá en vez de escribirla a mano: es lo que evita
// que dentro de tres páginas haya dos títulos iguales o un canonical apuntando
// al lugar equivocado.
//
// Lo que está resuelto acá y suele quedar mal cuando se hace a mano:
//  · metadataBase, sin el cual Next emite canonicals relativos que Google ignora
//  · canonical propio por página y por idioma
//  · hreflang con auto-referencia; un alternate roto invalida el set completo
//  · OpenGraph y Twitter, que es lo que decide si un link compartido en
//    WhatsApp o LinkedIn muestra imagen o un rectángulo vacío
//  · el escapado del JSON-LD, que es un vector de XSS real

import type { Metadata } from 'next'
import { site } from '@/config/site.config'
import { DEFAULT_LOCALE, type Lang } from '@/lib/i18n'

export const BASE = `https://${site.brand.domain}`

/** Ruta absoluta de una ruta relativa. */
export function url(path = ''): string {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`.replace(/\/$/, '') || BASE
}

/**
 * Set de hreflang. Solo se declaran los idiomas activos, y cada uno se
 * autorreferencia. Declarar un alternate hacia una URL que no existe hace que
 * Google descarte todo el set, no solo esa entrada.
 */
function languageAlternates(pathByLang: Partial<Record<Lang, string>>) {
  const languages: Record<string, string> = {}
  for (const lang of site.locales) {
    const p = pathByLang[lang]
    if (p !== undefined) languages[lang] = url(p)
  }
  return languages
}

/**
 * Metadata de la home de un idioma.
 * El título tiene que ser distinto entre idiomas y distinto del h1: si el título
 * repite el h1, se desperdicia el lugar donde se pueden cubrir otras búsquedas.
 */
export function homeMetadata(lang: Lang): Metadata {
  const path = lang === DEFAULT_LOCALE ? '/' : `/${lang}`
  const title = site.seo.title[lang]
  const description = site.seo.description[lang]

  const alternates = languageAlternates(
    Object.fromEntries(
      site.locales.map((l) => [l, l === DEFAULT_LOCALE ? '/' : `/${l}`]),
    ) as Partial<Record<Lang, string>>,
  )

  return {
    metadataBase: new URL(BASE),
    title,
    description,
    alternates: { canonical: url(path), languages: alternates },
    openGraph: {
      title,
      description,
      url: url(path),
      siteName: site.brand.name,
      type: 'website',
      locale: lang === 'es' ? 'es_AR' : 'en_US',
      images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: site.brand.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [site.seo.ogImage],
    },
  }
}

/**
 * Schema de la organización.
 *
 * Sobre `schemaType`: LocalBusiness pide dirección física y horarios, así que
 * usarlo sin local es declarar algo falso, y Google lo penaliza. Para un negocio
 * de servicios sin local, Organization es lo correcto aunque parezca menos
 * específico.
 */
export function organizationJsonLd(lang: Lang) {
  const social = site.brand.social ?? {}
  const sameAs = Object.values(social).filter(Boolean) as string[]

  return {
    '@context': 'https://schema.org',
    '@type': site.seo.schemaType ?? 'Organization',
    name: site.brand.name,
    url: BASE,
    logo: url(site.brand.logo),
    description: site.brand.description[lang],
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.contact.areaServed ? { areaServed: site.contact.areaServed } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      email: site.contact.email,
      contactType: 'sales',
      availableLanguage: site.locales,
    },
  }
}

/**
 * FAQPage.
 *
 * Aclaración honesta: Google retiró el rich result de FAQ para la mayoría de los
 * sitios, así que esto ya casi no pinta estrellitas en el buscador. Se sigue
 * poniendo porque los asistentes de IA lo leen para citar respuestas, y ese es
 * hoy el canal que crece.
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

/**
 * Serializa un objeto para meterlo en un <script type="application/ld+json">.
 *
 * SEGURIDAD: el escapado de `<` no es decorativo. Si algún día un dato del
 * schema viene de una fuente editable (un CMS, un formulario), un `</script>`
 * dentro de un string cierra la etiqueta y lo que sigue se ejecuta como JS.
 * Escapando acá, el problema no existe nunca.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
