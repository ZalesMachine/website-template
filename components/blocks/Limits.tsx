// components/blocks/Limits.tsx
// Lo que obtenés, y lo que no hacemos.
//
// Decir que no a algo sube la credibilidad de todo lo que sí se promete: se lee
// como foco, no como carencia. Pero una sección que ABRE con los límites es
// honesta e ilegible como propuesta de valor: el comprador lee una lista de
// restricciones antes de entender qué gana. Por eso la misma información se
// cuenta al revés: la columna grande es lo que obtiene, con el beneficio en el
// título y el detalle abajo, y lo que no hacemos va al costado.
//
// La honestidad no se pierde, se reubica: la aclaración incómoda va al pie de
// la columna grande y en mono, como la razón por la que el precio es el que es,
// no como el titular.
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { LimitItem, LimitsBlock } from '@/config/blocks/limits'
import type { Lang } from '@/config/types'

function Items({ items, dim = false }: { items: LimitItem[]; dim?: boolean }) {
  return (
    <ul className="mt-5 flex flex-col gap-4">
      {items.map((i) => (
        <li key={i.title}>
          <p className={`text-[15px] font-semibold leading-snug ${dim ? 'text-body' : 'text-heading'}`}>{i.title}</p>
          <p className={`mt-1 text-[13.5px] leading-relaxed ${dim ? 'text-faint' : 'text-muted'}`}>{i.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function Limits({ block }: { block: LimitsBlock; lang: Lang }) {
  return (
    <Section id={block.id ?? 'limits'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="secondary" />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Lo que se obtiene va primero y es la columna grande: es la respuesta
            a la pregunta incómoda, y darla primero es el punto. */}
        <MotionWrapper delay={0.1} className="h-full min-w-0">
          <div className="flex h-full flex-col rounded-card border border-primary/25 bg-primary/[0.035] p-6">
            <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-primary-strong">
              {block.included.title}
            </p>
            <Items items={block.included.items} />
            {block.included.note && (
              <p className="mt-auto border-t border-primary/15 pt-4 font-mono text-[12px] leading-relaxed text-primary-strong/80">
                {block.included.note}
              </p>
            )}
          </div>
        </MotionWrapper>

        <div className="flex min-w-0 flex-col gap-4">
          {block.aside && (
            <MotionWrapper delay={0.16}>
              <div className="rounded-card border border-line-strong bg-heading/[0.04] p-6">
                <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-heading">
                  {block.aside.title}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{block.aside.text}</p>
              </div>
            </MotionWrapper>
          )}

          {/* Lo que no hacemos, apagado: es contexto, no el argumento. */}
          <MotionWrapper delay={0.22} className="h-full">
            <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6">
              <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-faint">
                {block.excluded.title}
              </p>
              <Items items={block.excluded.items} dim />
            </div>
          </MotionWrapper>
        </div>
      </div>
    </Section>
  )
}
