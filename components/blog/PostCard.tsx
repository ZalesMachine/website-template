// components/blog/PostCard.tsx
// Tarjeta de un post en el índice, en relacionados y en la página de autor.

import Link from 'next/link'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'
import { formatDate, postPath, type Post } from '@/lib/blog'
import { fill, ui } from '@/lib/i18n'

export function PostCard({ post, lang, compact = false }: { post: Post; lang: Lang; compact?: boolean }) {
  const cluster = post.cluster ? site.blog?.clusters?.[post.cluster]?.[lang] : undefined
  return (
    <Link
      href={postPath(lang, post.slug)}
      className="group flex h-full min-w-0 flex-col gap-3 rounded-card border border-line bg-surface p-5 shadow-card transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-card-hover md:p-6"
    >
      {cluster && (
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
          <span className="h-1 w-1 rounded-full bg-primary-strong" />
          {cluster}
        </span>
      )}
      <span
        className={`font-display font-semibold leading-snug text-heading transition-colors group-hover:text-primary-strong ${
          compact ? 'text-base' : 'text-lg md:text-xl'
        }`}
      >
        {post.title}
      </span>
      {!compact && <span className="text-[15px] leading-relaxed text-muted">{post.excerpt ?? post.description}</span>}
      <span className="mt-auto pt-2 font-mono text-[11px] text-faint">
        <time dateTime={post.date}>{formatDate(post.date, lang)}</time> · {fill(ui(lang).readingTime, { n: post.readingMinutes })}
      </span>
    </Link>
  )
}
