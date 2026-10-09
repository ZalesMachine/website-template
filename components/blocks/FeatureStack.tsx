// components/blocks/FeatureStack.tsx
// Las piezas que componen la oferta, una tarjeta por pieza, en orden de proceso.
//
// La tarjeta tiene tres campos y no uno, porque las tres preguntas que se hace
// el que lee son distintas: qué es esto (hace), por qué me conviene (ayuda) y
// por qué te creo (dato). Un párrafo único las mezcla y no contesta ninguna.
//
// El id en mono es el título: la pieza tiene que leerse como software real y no
// como el nombre comercial de un servicio. Y el dato va al pie, empujado abajo,
// para que en una fila de tarjetas todos los datos queden a la misma altura y
// se puedan comparar de un vistazo.
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Dot, Section, SectionHeader } from '@/components/ui/Section'
import type { FeatureStackBlock } from '@/config/blocks/feature-stack'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'

const HOVER = {
  primary: 'hover:border-primary/30',
  secondary: 'hover:border-secondary/30',
  tertiary: 'hover:border-tertiary/30',
} as const

/** Columnas que no dejan una tarjeta sola en la última fila cuando se puede evitar. */
function columns(n: number): string {
  if (n % 4 === 0) return 'md:grid-cols-2 xl:grid-cols-4'
  if (n % 3 === 0) return 'md:grid-cols-2 lg:grid-cols-3'
  if (n === 2) return 'md:grid-cols-2'
  return 'md:grid-cols-2 xl:grid-cols-4'
}

export function FeatureStack({ block }: { block: FeatureStackBlock; lang: Lang }) {
  const role = block.accent ?? 'tertiary'
  const a = accentClass[role]

  return (
    <Section id={block.id ?? 'stack'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent={role} />

      <div className={`grid gap-4 ${columns(block.items.length)}`}>
        {block.items.map((m, i) => (
          <MotionWrapper key={m.id} delay={(i % 4) * 0.06} className="h-full min-w-0">
            <article
              className={`flex h-full flex-col rounded-card border border-line bg-surface p-5 transition-colors duration-200 ${HOVER[role]}`}
            >
              <div className="mb-3 flex items-center gap-2.5">
                <Dot accent={role} />
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* break-words: un id largo sin espacios ("production-data-layer")
                  no puede estirar la tarjeta en un teléfono. */}
              <h3 className={`break-words font-mono text-[15px] font-semibold leading-tight ${a.text}`}>{m.id}</h3>
              {m.title && (
                <p className="mt-1.5 text-[13px] font-medium uppercase tracking-[0.06em] text-faint">{m.title}</p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-body">{m.does}</p>
              {m.helps && <p className="mt-3 text-sm leading-relaxed text-muted">{m.helps}</p>}

              {m.proof && (
                <p className={`mt-auto pt-5 font-mono text-[12.5px] leading-relaxed opacity-80 ${a.text}`}>{m.proof}</p>
              )}
            </article>
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
