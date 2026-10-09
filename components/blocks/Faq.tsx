// components/sections/Faq.tsx
// Preguntas frecuentes, con FAQPage en JSON-LD.
//
// Es la sección con mejor relación esfuerzo/resultado de toda la landing, por
// dos motivos distintos:
//  · Comercial: resuelve las objeciones que hoy se contestan por mail una por
//    una, y baja la fricción para llegar a la reunión.
//  · AEO: es contenido en formato pregunta/respuesta, que es exactamente lo que
//    los asistentes de IA citan cuando alguien les pregunta por el rubro.
//
// Sobre el rich result de Google: lo restringió y ya casi no muestra el
// desplegable en el buscador. El schema se pone igual, pero por el canal de IA,
// no por las estrellitas.
//
// La regla que la hace útil: incluir las preguntas incómodas. Precio, plazos,
// qué pasa si no funciona, qué no hacen. Una FAQ que solo tiene preguntas
// cómodas se lee como folleto y no responde nada de lo que frena la decisión.
//
// El FAQPage en JSON-LD no se emite acá sino en PageView, que junta las
// preguntas de todos los bloques faq de la página: dos FAQPage en una misma URL
// es un error que Search Console marca.
//
// Implementada con <details>/<summary>: funciona sin JavaScript, es accesible
// por teclado de fábrica y el contenido está en el HTML inicial, así que los
// crawlers lo leen aunque esté colapsado.
//
// Cada respuesta puede llevar un link a un artículo que la desarrolla y una
// tabla. La tabla es un apoyo visual de la prosa, no un reemplazo: el JSON-LD
// solo lleva `a`, así que la respuesta escrita tiene que alcanzar sola. El
// scroll horizontal de la tabla vive adentro de la tarjeta, nunca en la página:
// en un teléfono seis columnas no entran y la página no puede moverse de costado.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader, externalProps } from '@/components/ui/Section'
import type { FaqBlock } from '@/config/blocks'
import type { FaqTable } from '@/config/blocks/faq'
import type { Lang } from '@/config/types'

/** Una celda corta no se corta: un precio partido en dos renglones se lee mal.
 *  Una larga lleva un piso de ancho para no caer en una palabra por renglón. */
function cellWidth(cell: string): string {
  return cell.length <= 22 ? 'whitespace-nowrap' : 'min-w-[160px]'
}

function AnswerTable({ table }: { table: FaqTable }) {
  return (
    <div className="px-5 pb-5">
      {/* `relative` contiene a cualquier hijo absoluto dentro del scroll: sin
          ancestro posicionado, un span sr-only se escapa y estira la página. */}
      <div className="relative overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="bg-heading/[0.04]">
              {table.head.map((h, i) => (
                <th
                  key={`${h}-${i}`}
                  scope="col"
                  className="px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={`${row.join('|')}-${r}`} className="border-t border-line">
                {row.map((cell, i) =>
                  // La primera celda nombra la fila: va como th[scope=row] para
                  // que un lector de pantalla la anuncie junto a cada valor.
                  i === 0 ? (
                    <th
                      key={i}
                      scope="row"
                      className={`px-3 py-2.5 align-top font-semibold text-heading ${cellWidth(cell)}`}
                    >
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className={`px-3 py-2.5 align-top text-body ${cellWidth(cell)}`}>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-2 font-mono text-[11px] text-faint">{table.note}</p>}
    </div>
  )
}

export function Faq({ block }: { block: FaqBlock; lang: Lang }) {
  return (
    <Section id={block.id ?? 'faq'}>
      <SectionHeader
        eyebrow={block.eyebrow}
        heading={block.heading}
        lede={block.lede}
        accent="tertiary"
      />

      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {block.items.map((item, i) => (
          <MotionWrapper key={item.q} delay={i * 0.04}>
            <details className="group min-w-0 rounded-card border border-line bg-surface transition-colors hover:border-line-strong open:border-line-strong">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15.5px] font-medium text-heading [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-lg leading-none text-primary transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{item.a}</p>
              {item.link && (
                <a
                  href={item.link.href}
                  {...externalProps(item.link.external)}
                  className="-mt-2 mb-5 inline-flex min-h-[44px] items-center gap-1.5 px-5 text-sm font-semibold text-tertiary transition-opacity hover:opacity-80"
                >
                  {item.link.label}
                  <span aria-hidden="true">→</span>
                </a>
              )}
              {item.table && <AnswerTable table={item.table} />}
            </details>
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
