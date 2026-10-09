// components/routes/PageView.tsx
// Una página del config: sus bloques en orden, dentro del Shell, con sus datos
// estructurados.
//
// JSON-LD por página:
//  · home: Organization y WebSite (una sola vez en el sitio)
//  · el resto: BreadcrumbList
//  · si hay bloques faq: UN FAQPage con todas sus preguntas juntas

import { RenderBlock } from '@/components/blocks/registry'
import { JsonLd } from '@/components/routes/JsonLd'
import { Shell } from '@/components/layout/Shell'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { resolveTracking } from '@/lib/cta'
import { localeHome, pagePath, ui, type PageId } from '@/lib/i18n'
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd, shortTitle, websiteJsonLd } from '@/lib/seo'

export function PageView({
  id,
  lang,
  alternates,
}: {
  id: PageId
  lang: Lang
  alternates: Partial<Record<Lang, string>>
}) {
  const p = site.pages[id]
  const blocks = resolveTracking(p.blocks[lang], p.utm)
  const headerCta = resolveTracking(p.header?.cta?.[lang] ?? site.headerCta[lang], p.utm)
  const faqs = blocks.flatMap((b) => (b.type === 'faq' ? b.items : []))

  const ld: unknown[] = []
  if (id === 'home') {
    ld.push(organizationJsonLd(lang), websiteJsonLd(lang))
  } else {
    ld.push(
      breadcrumbJsonLd([
        { name: ui(lang).home, path: localeHome(lang) },
        { name: p.breadcrumb?.[lang] ?? shortTitle(p.seo[lang].title), path: pagePath(id, lang) },
      ]),
    )
  }
  if (faqs.length) ld.push(faqJsonLd(faqs))

  return (
    <Shell lang={lang} alternates={alternates} campaign={p.header?.nav === false} cta={headerCta}>
      <JsonLd data={ld} />
      {blocks.map((block, i) => (
        <RenderBlock key={`${block.type}-${block.id ?? i}`} block={block} lang={lang} />
      ))}
    </Shell>
  )
}
