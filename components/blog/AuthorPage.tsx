// components/blog/AuthorPage.tsx
// La página de un autor: quién es, qué hace, dónde verificarlo y qué escribió.
// Es el destino del link del byline de cada post y del `author.url` del schema.

import { AuthorAvatar, authorJsonLd } from '@/components/blog/Author'
import { PostCard } from '@/components/blog/PostCard'
import { Shell } from '@/components/layout/Shell'
import { JsonLd } from '@/components/routes/JsonLd'
import { CONTAINER, externalProps } from '@/components/ui/Section'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { authorPath, blogIndexPath, postsByAuthor } from '@/lib/blog'
import { localeHome, ui } from '@/lib/i18n'
import { breadcrumbJsonLd, shortTitle } from '@/lib/seo'

export function AuthorPage({
  lang,
  authorKey,
  alternates,
}: {
  lang: Lang
  authorKey: string
  alternates: Partial<Record<Lang, string>>
}) {
  const blog = site.blog!
  const a = blog.authors![authorKey]
  const posts = postsByAuthor(lang, authorKey)

  return (
    <Shell lang={lang} alternates={alternates}>
      <JsonLd
        data={[
          { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: authorJsonLd(authorKey, lang) },
          breadcrumbJsonLd([
            { name: ui(lang).home, path: localeHome(lang) },
            { name: shortTitle(blog.seo[lang].title), path: blogIndexPath(lang) },
            { name: a.name, path: authorPath(lang, authorKey) },
          ]),
        ]}
      />
      <section id="hero" className={`${CONTAINER} pb-12 pt-32 md:pt-40`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <AuthorAvatar author={a} size={96} />
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-semibold text-heading md:text-4xl">{a.name}</h1>
            {a.role && <p className="mt-1 text-muted">{a.role[lang]}</p>}
            {a.sameAs && a.sameAs.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-4">
                {a.sameAs.map((href) => (
                  <a key={href} href={href} {...externalProps(true)} className="font-mono text-[12px] text-faint hover:text-heading">
                    {new URL(href).hostname.replace(/^www\./, '')}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        {a.bio && <p className="mt-8 max-w-prose text-lg leading-relaxed text-body">{a.bio[lang]}</p>}
      </section>
      {posts.length > 0 && (
        <div className={`${CONTAINER} grid gap-5 pb-20 md:grid-cols-2 lg:grid-cols-3`}>
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} lang={lang} />
          ))}
        </div>
      )}
    </Shell>
  )
}
