// components/blocks/Testimonials.tsx
// Prueba social con nombre y cara.
//
// Un testimonio sirve en la medida en que se pueda verificar. Con nombre, cargo
// y empresa, alguien podría buscar a esa persona en LinkedIn y preguntarle: eso
// es lo que lo hace creíble. Por eso, cuando hay `href`, el nombre es el link:
// es la forma más directa de decir "chequealo".
//
// Los testimonios van textuales, incluso con sus imperfecciones de habla. Uno
// editado para que suene bien suena a escrito por la agencia, que es exactamente
// la impresión que hay que evitar.
//
// `metric` va ARRIBA de la cita y no abajo: un número se lee antes que un
// párrafo, y si la cita lo respalda, el lector llega a la cita sabiendo de qué
// trata. Sin foto, iniciales (ver Avatar); nunca stock.

import { Avatar } from '@/components/ui/Avatar'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { PLACEHOLDER_DIM, PlaceholderMark } from '@/components/ui/PlaceholderMark'
import { Section, SectionHeader, externalProps } from '@/components/ui/Section'
import type { TestimonialsBlock } from '@/config/blocks/testimonials'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

/** Dos o cuatro en dos columnas: en tres, el cuarto queda solo en una fila. */
function gridCols(n: number): string {
  return n === 2 || n === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'
}

export function Testimonials({ block, lang }: { block: TestimonialsBlock; lang: Lang }) {
  const placeholder = ui(lang).placeholder

  return (
    <Section id={block.id ?? 'testimonials'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="secondary" />

      <div className={`grid gap-5 ${gridCols(block.items.length)}`}>
        {block.items.map((t, i) => (
          <MotionWrapper key={`${t.name}-${i}`} delay={(i % 3) * 0.08} className="h-full min-w-0">
            <figure className="flex h-full min-w-0 flex-col gap-5 rounded-card border border-line bg-surface p-6 shadow-card">
              {t.metric && (
                <p className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1 border-b border-line pb-4">
                  <span
                    className={`font-display text-3xl font-semibold leading-none text-secondary ${
                      t.metric.placeholder ? PLACEHOLDER_DIM : ''
                    }`}
                  >
                    {t.metric.value}
                  </span>
                  <span className="min-w-0 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                    {t.metric.label}
                  </span>
                  {t.metric.placeholder && <PlaceholderMark label={placeholder} />}
                </p>
              )}

              <blockquote className="flex-1 text-[15.5px] leading-relaxed text-body">{t.quote}</blockquote>

              <figcaption className="flex min-w-0 items-center gap-3 border-t border-line pt-4">
                <Avatar name={t.name} photo={t.photo} />
                <span className="min-w-0">
                  {t.href ? (
                    <a
                      href={t.href}
                      {...externalProps(t.href.startsWith('http'))}
                      className="block truncate text-[15px] font-semibold text-heading underline-offset-4 hover:underline"
                    >
                      {t.name}
                    </a>
                  ) : (
                    <span className="block truncate text-[15px] font-semibold text-heading">{t.name}</span>
                  )}
                  <span className="block truncate font-mono text-[11px] text-faint">
                    {[t.role, t.company].filter(Boolean).join(' · ')}
                  </span>
                </span>
              </figcaption>
            </figure>
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
