// components/blocks/UseCases.tsx
// Qué podés hacer con esto: casos de uso concretos, antes del inventario.
//
// Existe porque una página que pasa del hero a la lista de componentes muestra
// un inventario, y un inventario no vende: el comprador necesita ver primero
// para qué sirve y recién después con qué está hecho. Esta sección contesta
// "qué hago con esto"; la que sigue (featureStack, services) contesta "con qué".
//
// Cada tarjeta es un resultado, no una feature: el título dice qué lograste y
// el cuerpo dice cómo.
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Dot, Section, SectionHeader } from '@/components/ui/Section'
import type { UseCasesBlock } from '@/config/blocks/use-cases'
import type { Lang } from '@/config/types'

export function UseCases({ block }: { block: UseCasesBlock; lang: Lang }) {
  const odd = block.items.length % 2 === 1

  return (
    <Section id={block.id ?? 'use-cases'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" />

      {/* Dos columnas, no cuatro: cada tarjeta tiene un párrafo entero, y a
          cuatro columnas el texto cae en ocho renglones. Con un número impar,
          la última se estira a las dos columnas para no dejar un hueco. */}
      <div className="grid gap-4 md:grid-cols-2">
        {block.items.map((c, i) => (
          <MotionWrapper
            key={c.title}
            delay={Math.min(i, 5) * 0.06}
            className={`h-full min-w-0 ${odd && i === block.items.length - 1 ? 'md:col-span-2' : ''}`}
          >
            <article className="flex h-full flex-col rounded-card border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong">
              <div className="mb-3 flex items-center gap-2.5">
                <Dot accent={c.accent ?? 'primary'} />
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-heading [text-wrap:balance] md:text-xl">
                {c.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
            </article>
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
