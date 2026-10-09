// components/blocks/Videos.tsx
// Videos de YouTube en grilla, con miniatura hasta que alguien toca play.
//
// Un video donde se ve cómo se hace el trabajo prueba más que un párrafo que
// dice que se hace bien. Pero seis iframes en una grilla son la página más
// pesada del sitio, así que cada tarjeta monta el player recién al click (ver
// YouTubeFacade).
//
// La lista viene del config, no del feed del canal: el build no tiene red, y
// una selección a mano de los videos más alineados a la propuesta vale más que
// la cronología. El costo es que un video nuevo requiere tocar el config.
//
// Dos salidas con jerarquía distinta a propósito: el canal es el destino de la
// sección y se queda con el botón; el desvío (todos los recursos) va como link,
// para que sume sin competir por la misma atención.
//
// Server component: título y descripción en el HTML inicial; solo el player es
// cliente.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Section, SectionHeader, externalProps } from '@/components/ui/Section'
import { YouTubeFacade } from '@/components/ui/YouTubeFacade'
import type { VideosBlock } from '@/config/blocks/videos'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'
import { youtubeId } from '@/lib/seo'

export function Videos({ block, lang }: { block: VideosBlock; lang: Lang }) {
  const play = ui(lang).playVideo
  // Una URL que no es de YouTube se descarta en vez de romper la grilla con
  // una miniatura vacía.
  const videos = block.items.flatMap((v) => {
    const id = youtubeId(v.url)
    return id ? [{ ...v, id }] : []
  })

  return (
    <Section id={block.id ?? 'videos'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="secondary" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <MotionWrapper key={v.id} delay={(i % 3) * 0.08} className="h-full min-w-0">
            <article className="gradient-card flex h-full flex-col overflow-hidden rounded-card">
              <YouTubeFacade id={v.id} title={v.title} playLabel={play} thumbnail={v.thumbnail} />
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="text-sm font-semibold leading-snug text-heading">{v.title}</h3>
                {v.description && <p className="text-[13px] leading-relaxed text-muted">{v.description}</p>}
              </div>
            </article>
          </MotionWrapper>
        ))}
      </div>

      {(block.cta || block.secondaryCta) && (
        <MotionWrapper direction="up" delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {block.cta && <Button cta={block.cta} variant="outline" />}
            {block.secondaryCta && (
              <a
                href={block.secondaryCta.href}
                {...externalProps(block.secondaryCta.external)}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-primary-strong"
              >
                {block.secondaryCta.label}
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </MotionWrapper>
      )}
    </Section>
  )
}
