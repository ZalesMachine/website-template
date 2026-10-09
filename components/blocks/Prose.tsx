// components/blocks/Prose.tsx
// Texto largo en Markdown, con la tipografía del blog. Ver config/blocks/prose.ts.
//
// Server component asíncrono: convierte el Markdown en el build, con la misma
// allowlist que los posts, así un <script> pegado en el config no llega nunca
// al HTML.

import { CONTAINER, Heading } from '@/components/ui/Section'
import type { ProseBlock } from '@/config/blocks/prose'
import type { Lang } from '@/config/types'
import { renderMarkdown } from '@/lib/markdown'

export async function Prose({ block }: { block: ProseBlock; lang: Lang }) {
  const { html } = await renderMarkdown(block.body)
  return (
    <section id={block.id ?? 'prose'} className={block.asPageTitle ? 'pb-20 pt-32 md:pt-40' : 'py-14 md:py-20'}>
      <div className={CONTAINER}>
        <div className="mx-auto max-w-prose">
          <Heading content={block.heading} as={block.asPageTitle ? 'h1' : 'h2'} align="left" />
          {block.updated && <p className="mt-3 font-mono text-[12px] text-faint">{block.updated}</p>}
          <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </section>
  )
}
