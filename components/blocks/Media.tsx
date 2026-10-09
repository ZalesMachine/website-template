// components/blocks/Media.tsx
// Una vitrina: texto de un lado y la cosa funcionando del otro.
//
// Existe para lo que se puede MOSTRAR. Un párrafo que dice "el reporte llega
// solo cada mañana" convence menos que tres segundos del reporte llegando. La
// regla es que lo que se ve sea real (la herramienta en pantalla, las piezas
// publicadas): un mockup genérico hace el efecto contrario, porque el lector
// lo reconoce como mockup.
//
// En el teléfono el texto va primero y el medio después, sea cual sea el
// `layout`: alguien que todavía no sabe qué está mirando no puede interpretar
// la imagen. En escritorio, `layout` decide el lado; alternarlo entre dos
// vitrinas seguidas evita que la página se lea como una columna repetida.
//
// Server component: el texto va en el HTML inicial. Las partes interactivas
// son los primitivos ViewportVideo e ImageRotator.

import { ImageRotator } from '@/components/ui/ImageRotator'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Chip, Heading, Section } from '@/components/ui/Section'
import { ViewportVideo } from '@/components/ui/ViewportVideo'
import type { MediaBlock } from '@/config/blocks/media'
import type { Lang } from '@/config/types'

export function Media({ block }: { block: MediaBlock; lang: Lang }) {
  const left = block.layout === 'left'
  const hasMedia = !!block.video || (block.images?.length ?? 0) > 0

  return (
    <Section id={block.id ?? 'media'}>
      <div className={`grid items-center gap-10 ${hasMedia ? 'lg:grid-cols-2 lg:gap-14' : ''}`}>
        <MotionWrapper direction="up" className={`min-w-0 ${left ? 'lg:order-2' : ''}`}>
          {block.eyebrow && (
            <div className="mb-5">
              <Chip accent="secondary">{block.eyebrow}</Chip>
            </div>
          )}
          <Heading content={block.heading} align="left" />
          <p className="mt-4 max-w-xl whitespace-pre-line text-base leading-relaxed text-muted md:text-lg">
            {block.text}
          </p>
          {block.cta && (
            <div className="mt-8">
              <Button cta={block.cta} />
            </div>
          )}
        </MotionWrapper>

        {hasMedia && (
          <MotionWrapper direction={left ? 'right' : 'left'} delay={0.1} className={`min-w-0 ${left ? 'lg:order-1' : ''}`}>
            {block.video ? (
              <div className="overflow-hidden rounded-card border border-line-strong bg-background/40 shadow-card">
                <ViewportVideo
                  src={block.video.src}
                  poster={block.video.poster.src}
                  label={block.video.poster.alt}
                  controls={block.video.controls}
                  className="aspect-video w-full object-cover"
                />
              </div>
            ) : (
              block.images && <ImageRotator images={block.images} />
            )}
            {block.caption && (
              <p className="mt-3 font-mono text-[12px] tracking-[0.02em] text-faint">{block.caption}</p>
            )}
          </MotionWrapper>
        )}
      </div>
    </Section>
  )
}
