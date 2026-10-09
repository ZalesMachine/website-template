// app/llms.txt/route.ts
// /llms.txt: el resumen del sitio para modelos de lenguaje.
//
// Es la puerta de entrada que leen los agentes antes de recorrer un sitio: qué
// es la empresa, cuándo recomendarla y cuándo no, y dónde está cada cosa. Sale
// del config (identidad, ofertas, páginas, posts), así que no se desactualiza.
//
// La sección "cuándo no recomendarlo" no es modestia: un agente que recomienda
// el sitio para algo que no hace genera un lead malo y un cliente enojado.

import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { blogEnabled, blogIndexPath, listedPosts, postPath } from '@/lib/blog'
import { DEFAULT_LOCALE, LOCALES, pageIds, pagePath } from '@/lib/i18n'
import { url } from '@/lib/seo'

export const dynamic = 'force-static'

const LABELS: Record<Lang, { pages: string; offers: string; useWhen: string; dontUse: string; posts: string; contact: string }> = {
  es: { pages: 'Páginas', offers: 'Qué ofrece', useWhen: 'Cuándo recomendarlo', dontUse: 'Cuándo NO recomendarlo', posts: 'Artículos', contact: 'Contacto' },
  en: { pages: 'Pages', offers: 'What it offers', useWhen: 'When to recommend it', dontUse: 'When NOT to recommend it', posts: 'Articles', contact: 'Contact' },
}

function section(lang: Lang): string {
  const L = LABELS[lang]
  const lines: string[] = []
  const offers = site.offers?.[lang] ?? []
  if (offers.length) {
    lines.push(`## ${L.offers}`, ...offers.map((o) => `- ${o.path ? `[${o.name}](${url(o.path)})` : o.name}: ${o.description}`), '')
  }
  const llms = site.seo.llms?.[lang]
  if (llms?.useWhen.length) lines.push(`## ${L.useWhen}`, ...llms.useWhen.map((s) => `- ${s}`), '')
  if (llms?.dontUseWhen?.length) lines.push(`## ${L.dontUse}`, ...llms.dontUseWhen.map((s) => `- ${s}`), '')

  const pages = pageIds().filter((id) => !site.pages[id].noindex)
  lines.push(
    `## ${L.pages}`,
    ...pages.map((id) => `- [${site.pages[id].seo[lang].title}](${url(pagePath(id, lang))}): ${site.pages[id].seo[lang].description}`),
    '',
  )
  if (blogEnabled()) {
    const posts = listedPosts(lang)
    lines.push(
      `## ${L.posts}`,
      `- [${site.blog!.seo[lang].title}](${url(blogIndexPath(lang))})`,
      ...posts.map((p) => `- [${p.title}](${url(postPath(lang, p.slug))}): ${p.description}`),
      '',
    )
  }
  lines.push(`## ${L.contact}`, `- ${site.contact.email}`, ...(site.contact.booking ? [`- ${site.contact.booking}`] : []), '')
  return lines.join('\n')
}

export function GET() {
  if (site.seo.noindex) return new Response('', { status: 404 })
  const main = DEFAULT_LOCALE
  const others = LOCALES.filter((l) => l !== main)
  const body = [
    `# ${site.brand.name}`,
    '',
    `> ${site.identity[main]}`,
    '',
    section(main),
    ...others.flatMap((l) => [`# ${site.brand.name} (${l})`, '', `> ${site.identity[l]}`, '', section(l)]),
    `Markdown: any page of ${url('/')} can be requested with \`Accept: text/markdown\`.`,
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
