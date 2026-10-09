// components/blog/Author.tsx
// Foto (o iniciales) de un autor, y su Person en JSON-LD.
//
// Un post con autor verificable (nombre, cargo, LinkedIn) pesa más para Google y
// para los modelos de IA que uno firmado por "el equipo": es la señal de
// experiencia y responsabilidad que piden las guías de calidad (E-E-A-T).

import Image from 'next/image'
import { site } from '@/config/site.config'
import type { BlogConfig, Lang } from '@/config/types'
import { authorPath } from '@/lib/blog'
import { url } from '@/lib/seo'

export type AuthorDef = NonNullable<BlogConfig['authors']>[string]

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

export function AuthorAvatar({ author, size = 44 }: { author: AuthorDef; size?: number }) {
  if (author.photo) {
    return (
      <Image
        src={author.photo}
        alt={author.name}
        width={size}
        height={size}
        className="shrink-0 rounded-full border border-line object-cover"
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full bg-primary-strong font-semibold text-on-primary"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials(author.name)}
    </span>
  )
}

export function authorJsonLd(key: string, lang: Lang) {
  const a = site.blog!.authors![key]
  return {
    '@type': 'Person',
    '@id': `${url(authorPath(lang, key))}#person`,
    name: a.name,
    url: url(authorPath(lang, key)),
    ...(a.role ? { jobTitle: a.role[lang] } : {}),
    ...(a.photo ? { image: url(a.photo) } : {}),
    ...(a.sameAs?.length ? { sameAs: a.sameAs } : {}),
    worksFor: { '@id': `https://${site.brand.domain}/#organization` },
  }
}
