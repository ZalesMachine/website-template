// components/sections/Testimonials.tsx
// Prueba social con nombre y cara.
//
// Un testimonio sirve en la medida en que se pueda verificar. Con nombre, cargo
// y empresa, alguien podría buscar a esa persona en LinkedIn y preguntarle: eso
// es lo que lo hace creíble. Un "Juan P., cliente satisfecho" no aporta nada y
// además señala que no hay clientes dispuestos a poner el nombre.
//
// Los testimonios van textuales, incluso con sus imperfecciones de habla. Uno
// editado para que suene bien suena a escrito por la agencia, que es exactamente
// la impresión que hay que evitar.
//
// Sin foto se usan las iniciales sobre el degradado de marca. Nunca una foto de
// stock: si alguien reconoce la imagen de banco, se cae la credibilidad de toda
// la página, no solo de esta sección.

import Image from 'next/image'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { TestimonialsContent } from '@/config/types'

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

export function Testimonials({ content }: { content: TestimonialsContent }) {
  return (
    <Section id="testimonials">
      <SectionHeader eyebrow={content.eyebrow} heading={content.heading} accent="secondary" />

      <div className="grid gap-5 md:grid-cols-3">
        {content.items.map((t, i) => (
          <MotionWrapper key={`${t.name}-${i}`} delay={i * 0.09} className="h-full">
            <figure className="flex h-full min-w-0 flex-col gap-5 rounded-card border border-white/10 bg-white/[0.03] p-6">
              <blockquote className="flex-1 text-[15.5px] leading-relaxed text-white/80">
                {t.quote}
              </blockquote>

              <figcaption className="flex items-center gap-3 border-t border-white/10 pt-4">
                {t.avatar ? (
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={40}
                    height={40}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--accent-primary),var(--accent-secondary),var(--accent-tertiary))] text-[13px] font-bold text-background"
                  >
                    {initials(t.name)}
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">{t.name}</span>
                  <span className="block truncate font-mono text-[11px] text-white/50">
                    {t.role} · {t.company}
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
