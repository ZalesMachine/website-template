// components/blocks/CostComparison.tsx
// "Contratar a alguien vs. tener el sistema": las formas de resolver lo mismo,
// con números.
//
// El eje no es "armar vs. comprar", es CUÁNTAS MANOS QUERÉS ENCIMA. Por eso
// cada opción tiene un peso visual distinto: la propia con el borde de marca,
// una segunda modalidad que también vendés como caja hermana, y la que no
// vendés apagada, como fondo contra el que se leen las otras. Si las tres
// tuvieran el mismo peso, la sección sería un catálogo y no un argumento.
//
// El resumen (highlights) va antes del detalle: es lo que se lleva alguien que
// escanea y no lee las columnas. Y sale literal de las columnas: un número que
// aparece solo arriba no se puede verificar y le resta a todos los demás.
//
// Tarjetas y no tabla: en el teléfono cada opción se lee entera, de arriba a
// abajo, sin deslizar de costado. En escritorio las filas se alinean de
// tarjeta a tarjeta con subgrid, así que la comparación renglón por renglón
// (la que hace una tabla) sigue estando.
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Dot, Section, SectionHeader } from '@/components/ui/Section'
import type { CostComparisonBlock, CostOption } from '@/config/blocks/cost-comparison'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'

/** Los tres pesos visuales de una opción. */
function look(o: CostOption) {
  if (o.featured) {
    return {
      card: 'gradient-card',
      name: 'text-primary-strong',
      price: 'text-primary-strong',
      value: 'text-heading',
      verdict: 'text-primary-strong',
    }
  }
  if (o.dimmed) {
    return {
      card: 'border border-line',
      name: 'text-faint',
      price: 'text-muted',
      value: 'text-muted',
      verdict: 'text-faint',
    }
  }
  return {
    card: 'border border-line-strong bg-heading/[0.03]',
    name: 'text-heading',
    price: 'text-heading',
    value: 'text-body',
    verdict: 'text-body',
  }
}

const LG_COLS: Record<number, string> = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
}

export function CostComparison({ block }: { block: CostComparisonBlock; lang: Lang }) {
  const options = block.options.slice(0, 4)
  const maxRows = Math.max(...options.map((o) => o.rows.length))
  const hasVerdict = options.some((o) => o.verdict)
  // Renglones de cada tarjeta: nombre, precio, las filas y el veredicto. Con
  // subgrid, cada renglón mide lo que mide el más alto de su fila entre todas
  // las tarjetas, y por eso los valores quedan alineados.
  const span = 2 + maxRows + (hasVerdict ? 1 : 0)

  return (
    <Section id={block.id ?? 'costs'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" />

      {block.highlights && block.highlights.length > 0 && (
        <MotionWrapper direction="up" delay={0.05}>
          <div className="mb-8 grid gap-3 sm:grid-cols-3">
            {block.highlights.slice(0, 3).map((h) => {
              const a = accentClass[h.accent ?? 'primary']
              return (
                <div key={h.label} className="min-w-0 rounded-card border border-line bg-surface px-5 py-4">
                  <span className="mb-2 flex items-center gap-2">
                    <Dot accent={h.accent ?? 'primary'} />
                    <span className={`font-mono text-xl font-semibold tabular-nums leading-none ${a.text}`}>
                      {h.value}
                    </span>
                  </span>
                  <span className="block text-[13px] leading-snug text-muted">{h.label}</span>
                </div>
              )
            })}
          </div>
        </MotionWrapper>
      )}

      <div
        className={`grid gap-4 sm:grid-cols-2 lg:gap-y-0 ${LG_COLS[options.length] ?? 'lg:grid-cols-3'}`}
        style={{ ['--rows' as string]: span }}
      >
        {options.map((o, i) => {
          const s = look(o)
          return (
            <MotionWrapper
              key={o.name}
              delay={i * 0.08}
              className="min-w-0 lg:row-[span_var(--rows)] lg:grid lg:grid-rows-subgrid"
            >
              <article
                className={`flex h-full min-w-0 flex-col rounded-card p-5 md:p-6 lg:row-[span_var(--rows)] lg:grid lg:grid-rows-subgrid lg:gap-0 ${s.card}`}
              >
                <h3 className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${s.name}`}>{o.name}</h3>

                <p className="pb-4 pt-3">
                  <span className={`block text-2xl font-semibold tabular-nums leading-tight ${s.price}`}>
                    {o.price}
                  </span>
                  {o.priceNote && (
                    <span className="mt-1 block font-mono text-[11px] text-faint">{o.priceNote}</span>
                  )}
                </p>

                {Array.from({ length: maxRows }, (_, r) => {
                  const row = o.rows[r]
                  // Una opción con menos filas deja el renglón vacío en vez de
                  // correr las siguientes: así el veredicto no sube y las filas
                  // siguen alineadas con las de las otras tarjetas.
                  if (!row) return <div key={`empty-${r}`} aria-hidden="true" />
                  return (
                    <div key={`${row.label}-${r}`} className="border-t border-line py-3">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-faint">{row.label}</p>
                      <p className={`mt-1 font-mono text-[13px] font-medium leading-snug ${s.value}`}>{row.value}</p>
                    </div>
                  )
                })}

                {hasVerdict && (
                  <p
                    className={`mt-auto border-t border-line pt-4 text-[14px] font-medium leading-snug lg:mt-0 ${s.verdict}`}
                  >
                    {o.verdict}
                  </p>
                )}
              </article>
            </MotionWrapper>
          )
        })}
      </div>

      {block.note && <p className="mt-4 font-mono text-[11px] text-faint">{block.note}</p>}
    </Section>
  )
}
