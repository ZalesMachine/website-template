// components/blog/Article.tsx
// Un post del blog.
//
// Lo que tiene y por qué:
//  · BlogPosting + BreadcrumbList (+ VideoObject si hay video) en el HTML del
//    servidor: los crawlers de IA no ejecutan JS y el schema inyectado desde el
//    cliente se procesa tarde o nunca.
//  · Autor real con página propia y Person schema (señal de E-E-A-T).
//  · datePublished y dateModified reales. No se falsea frescura: un `updated`
//    solo va cuando el contenido cambió de verdad.
//  · Índice de los h2 al costado en pantallas grandes. En mobile no: ocuparía
//    la pantalla entera antes del texto.
//  · Relacionados del mismo cluster: links internos que el índice devuelve, en
//    las dos direcciones.
//  · Sin FAQPage: Google retiró ese rich result (2026-05-07) y replicarlo por
//    artículo no suma.

import Link from 'next/link'
import { AuthorAvatar, authorJsonLd } from '@/components/blog/Author'
import { PostCard } from '@/components/blog/PostCard'
import { VideoEmbed } from '@/components/blog/VideoEmbed'
import { Shell } from '@/components/layout/Shell'
import { JsonLd } from '@/components/routes/JsonLd'
import { Button, CONTAINER } from '@/components/ui/Section'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { authorPath, blogIndexPath, formatDate, getPost, postPath, relatedPosts } from '@/lib/blog'
import { fill, localeHome, ui } from '@/lib/i18n'
import { renderMarkdown } from '@/lib/markdown'
import { BASE, breadcrumbJsonLd, ogImageUrl, shortTitle, url, youtubeId } from '@/lib/seo'

export async function Article({
  lang,
  slug,
  alternates,
}: {
  lang: Lang
  slug: string
  alternates: Partial<Record<Lang, string>>
}) {
  const blog = site.blog!
  const post = getPost(lang, slug)!
  const t = ui(lang)
  const { html, toc } = await renderMarkdown(post.body)
  const related = relatedPosts(post)
  const author = post.author ? blog.authors?.[post.author] : undefined
  const cluster = post.cluster ? blog.clusters?.[post.cluster]?.[lang] : undefined
  const video = post.video ? youtubeId(post.video) : null
  const cta = blog.cta?.[lang]
  const blogName = shortTitle(blog.seo[lang].title)
  const path = postPath(lang, slug)

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image: url(ogImageUrl(lang, `blog/${slug}`)),
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: lang,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url(path) },
      publisher: { '@id': `${BASE}/#organization` },
      ...(author && post.author ? { author: authorJsonLd(post.author, lang) } : {}),
      ...(cluster ? { articleSection: cluster } : {}),
    },
    breadcrumbJsonLd([
      { name: t.home, path: localeHome(lang) },
      { name: blogName, path: blogIndexPath(lang) },
      { name: post.title, path },
    ]),
    ...(video
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'VideoObject',
            name: post.title,
            description: post.description,
            thumbnailUrl: [`https://i.ytimg.com/vi/${video}/hqdefault.jpg`],
            uploadDate: post.date,
            embedUrl: `https://www.youtube-nocookie.com/embed/${video}`,
            contentUrl: `https://www.youtube.com/watch?v=${video}`,
          },
        ]
      : []),
  ]

  return (
    <Shell lang={lang} alternates={alternates}>
      <JsonLd data={ld} />
      <article id="hero" className={`${CONTAINER} pb-20 pt-28 md:pt-36`}>
        <nav aria-label={t.breadcrumb} className="mb-8 font-mono text-[11px] text-faint">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={localeHome(lang)} className="transition-colors hover:text-heading">
                {t.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={blogIndexPath(lang)} className="transition-colors hover:text-heading">
                {blogName}
              </Link>
            </li>
            {cluster && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`${blogIndexPath(lang)}#${post.cluster}`} className="transition-colors hover:text-heading">
                    {cluster}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        <header className="mb-8 max-w-4xl">
          <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-heading [text-wrap:balance] md:text-[2.75rem]">
            {post.title}
          </h1>
          {post.excerpt && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{post.excerpt}</p>}

          <div className="mt-7 flex flex-wrap items-center gap-4 border-y border-line py-4">
            {author && post.author && (
              <>
                <AuthorAvatar author={author} />
                <div className="text-sm leading-tight">
                  <Link
                    href={authorPath(lang, post.author)}
                    className="font-semibold text-heading transition-colors hover:text-primary-strong"
                  >
                    {author.name}
                  </Link>
                  {author.role && <p className="mt-0.5 text-muted">{author.role[lang]}</p>}
                </div>
              </>
            )}
            <div className="ml-auto text-right font-mono text-[11px] text-faint">
              <p>
                <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              </p>
              {post.updated && (
                <p>
                  {t.updatedOn} <time dateTime={post.updated}>{formatDate(post.updated, lang)}</time>
                </p>
              )}
              <p>{fill(t.readingTime, { n: post.readingMinutes })}</p>
            </div>
          </div>
        </header>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <div className="min-w-0 max-w-prose">
            {video && <VideoEmbed id={video} title={post.title} playLabel={t.playVideo} />}
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
          </div>

          {toc.length > 1 && (
            <aside className="hidden lg:block">
              <nav aria-label={t.toc} className="sticky top-28">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{t.toc}</p>
                <ol className="space-y-2 border-l border-line text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="-ml-px block border-l border-transparent pl-4 leading-snug text-muted transition-colors hover:border-primary-strong hover:text-heading"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          )}
        </div>

        {cta && (
          <aside className="gradient-card mt-14 rounded-card p-6 md:p-8">
            <h2 className="font-display text-xl font-semibold text-heading [text-wrap:balance] md:text-2xl">{cta.heading}</h2>
            {cta.text && <p className="mt-2 max-w-2xl text-muted">{cta.text}</p>}
            <div className="mt-5">
              <Button cta={cta.cta} />
            </div>
          </aside>
        )}

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-5 font-display text-lg font-semibold text-heading">{t.related}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <PostCard key={r.slug} post={r} lang={lang} compact />
              ))}
            </div>
          </section>
        )}
      </article>
    </Shell>
  )
}
