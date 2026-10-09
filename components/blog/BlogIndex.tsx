// components/blog/BlogIndex.tsx
// El índice del blog: los posts publicados, agrupados por cluster si hay.
//
// Los posts `unlisted` no aparecen acá a propósito (se llega por link directo).
// Los clusters tienen ancla propia (#<cluster>), que es adonde apunta la
// etiqueta de cluster de cada artículo: así un post linkea a sus vecinos y el
// índice a cada post, en las dos direcciones.

import { PostCard } from '@/components/blog/PostCard'
import { Shell } from '@/components/layout/Shell'
import { JsonLd } from '@/components/routes/JsonLd'
import { CONTAINER, Heading, Lede } from '@/components/ui/Section'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { blogIndexPath, listedPosts } from '@/lib/blog'
import { localeHome, ui } from '@/lib/i18n'
import { breadcrumbJsonLd, shortTitle } from '@/lib/seo'

export function BlogIndex({ lang, alternates }: { lang: Lang; alternates: Partial<Record<Lang, string>> }) {
  const blog = site.blog!
  const posts = listedPosts(lang)
  const clusters = blog.clusters ?? {}
  const groups = Object.keys(clusters)
    .map((key) => ({ key, label: clusters[key][lang], posts: posts.filter((p) => p.cluster === key) }))
    .filter((g) => g.posts.length > 0)
  const loose = posts.filter((p) => !p.cluster || !clusters[p.cluster])

  return (
    <Shell lang={lang} alternates={alternates}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: ui(lang).home, path: localeHome(lang) },
            { name: shortTitle(blog.seo[lang].title), path: blogIndexPath(lang) },
          ]),
        ]}
      />
      <section id="hero" className="aura-hero pb-10 pt-32 md:pb-14 md:pt-40">
        <div className={CONTAINER}>
          <Heading as="h1" content={blog.heading[lang]} align="left" />
          {blog.lede && <Lede align="left">{blog.lede[lang]}</Lede>}
        </div>
      </section>

      <div className={`${CONTAINER} pb-20`}>
        {groups.length > 0 && groups.length < posts.length ? (
          <div className="flex flex-col gap-14">
            {groups.map((g) => (
              <section key={g.key} id={g.key}>
                <h2 className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{g.label}</h2>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {g.posts.map((p) => (
                    <PostCard key={p.slug} post={p} lang={lang} />
                  ))}
                </div>
              </section>
            ))}
            {loose.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {loose.map((p) => (
                  <PostCard key={p.slug} post={p} lang={lang} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} lang={lang} />
            ))}
          </div>
        )}
      </div>
    </Shell>
  )
}
