// components/routes/route.tsx
// La implementación de la ruta única de cada idioma. Los archivos de app/ solo
// la conectan (Next exige que generateStaticParams y compañía se exporten desde
// el archivo de la ruta).
//
// `prefixed` distingue las dos formas de servir un idioma: en la raíz (el
// primero de site.locales) o bajo /<idioma>. Un idioma que no corresponde a esa
// forma no genera ninguna URL: con locales ['es', 'en'], app/(es)/es no produce
// nada y app/(en)/en produce todo el inglés.

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AuthorPage } from '@/components/blog/AuthorPage'
import { Article } from '@/components/blog/Article'
import { BlogIndex } from '@/components/blog/BlogIndex'
import { Catalog } from '@/components/catalog/Catalog'
import { PageView } from '@/components/routes/PageView'
import { routeMetadata } from '@/components/routes/metadata'
import type { Lang } from '@/config/types'
import { DEFAULT_LOCALE, isActiveLocale } from '@/lib/i18n'
import { allSegments, alternatesFor, resolve } from '@/lib/routes'

type Params = Promise<{ slug?: string[] }>

export function makeRoute(lang: Lang, prefixed: boolean) {
  const serves = isActiveLocale(lang) && (prefixed ? lang !== DEFAULT_LOCALE : lang === DEFAULT_LOCALE)

  async function generateStaticParams() {
    if (!serves) return []
    return allSegments(lang).map((slug) => ({ slug }))
  }

  async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params
    const r = serves ? resolve(lang, slug ?? []) : null
    return r ? routeMetadata(lang, r) : {}
  }

  async function Page({ params }: { params: Params }) {
    const { slug } = await params
    const r = serves ? resolve(lang, slug ?? []) : null
    if (!r) notFound()
    const alternates = alternatesFor(r)
    switch (r.kind) {
      case 'page':
        return <PageView id={r.id} lang={lang} alternates={alternates} />
      case 'blog-index':
        return <BlogIndex lang={lang} alternates={alternates} />
      case 'post':
        return <Article lang={lang} slug={r.slug} alternates={alternates} />
      case 'author':
        return <AuthorPage lang={lang} authorKey={r.key} alternates={alternates} />
      case 'catalog':
        return <Catalog />
    }
  }

  return { generateStaticParams, generateMetadata, Page }
}
