// components/blocks/Criteria.tsx
// Lo que el producto mira, mide o conecta, en racimo alrededor de la marca
// (un cliente, adaptado del layout de "integraciones" de 21st.dev: racimo de
// tarjetas de un lado, texto y CTA del otro).
//
// El racimo comunica que todo converge en un mismo lugar, y ese lugar es la
// marca: su isologo va en el centro con el borde encendido. El brillo que
// recorre el marco dice "esto está funcionando" sin escribirlo.
//
// Lo que se corrigió de un cliente: el racimo era un 2 / 3 / 2 armado a mano con
// seis variables, y del séptimo item en adelante los descartaba en silencio.
// Acá las filas se calculan para cualquier cantidad (ver `cluster`), y cada
// tarjeta lleva etiqueta además del icono: un icono solo es un jeroglífico.

import Image from 'next/image'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Eyebrow, Heading, Lede, Section } from '@/components/ui/Section'
import type { CriteriaBlock } from '@/config/blocks/criteria'
import { site } from '@/config/site.config'
import type { Lang } from '@/config/types'

type Item = CriteriaBlock['items'][number]
type Row = { items: Item[]; center?: boolean }

/**
 * Arma las filas del racimo. La fila del medio lleva el logo en el centro y
 * (m - 1) items repartidos a los costados; el resto se reparte arriba y
 * abajo en filas de hasta m, con la más corta hacia afuera. Eso da la forma de
 * constelación: 1 / 3 / 1 con cuatro, 2 / 3 / 2 con seis, 3 / 5 / 3 con diez.
 *
 * m es 3 hasta ocho items y 5 desde nueve: con más, una fila del medio de tres
 * deja una torre de filas apiladas.
 */
function cluster(items: Item[]): Row[] {
  const m = items.length > 8 ? 5 : 3
  const side = Math.min(m - 1, items.length)
  const middle = items.slice(0, side)
  const rest = items.slice(side)
  const top = rest.slice(0, Math.ceil(rest.length / 2))
  const bottom = rest.slice(top.length)

  // Filas de hasta m, con la incompleta primero. Arriba queda así (afuera);
  // abajo se invierte para que también quede afuera.
  const chunk = (list: Item[]): Row[] => {
    if (list.length === 0) return []
    const first = list.length % m || m
    const rows: Row[] = [{ items: list.slice(0, first) }]
    for (let k = first; k < list.length; k += m) rows.push({ items: list.slice(k, k + m) })
    return rows
  }

  return [...chunk(top), { items: middle, center: true }, ...chunk(bottom).reverse()]
}

function Card({ item }: { item: Item }) {
  return (
    <div
      role="listitem"
      className="flex h-24 w-24 flex-col items-center justify-center gap-2 rounded-card border border-line bg-background px-2 text-center shadow-card sm:h-28 sm:w-28 md:h-32 md:w-32"
    >
      {item.icon && <Icon name={item.icon} size={24} className="text-primary-strong" />}
      <span className="font-mono text-[10px] leading-tight text-muted md:text-[11px]">{item.label}</span>
    </div>
  )
}

/** La tarjeta de la marca, con el anillo de luz recorriendo el borde. */
function BrandCard() {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-card shadow-[0_10px_34px_var(--accent-primary-22)] sm:h-28 sm:w-28 md:h-32 md:w-32">
      <span aria-hidden="true" className="beam-ring" />
      {/* Tapa el centro y deja ver solo el anillo del borde. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-[1.5px] rounded-card bg-background" />
      <Image
        src={site.brand.mark ?? site.brand.logo}
        alt={site.brand.name}
        width={160}
        height={160}
        unoptimized
        className="relative h-auto max-h-12 w-14 object-contain md:w-20"
      />
    </div>
  )
}

export function Criteria({ block }: { block: CriteriaBlock; lang: Lang }) {
  const rows = cluster(block.items)

  return (
    <Section id={block.id ?? 'criteria'}>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <MotionWrapper direction="up" className="relative mx-auto w-full min-w-0 max-w-full lg:w-fit">
          {/* Degradé que apaga el racimo hacia los bordes: el ojo va al centro
              y las tarjetas de las puntas no compiten. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{ background: 'radial-gradient(farthest-side, transparent 85%, var(--bg) 100%)' }}
          />
          {/* role="list" en el contenedor y no ul/li por fila: para un lector
              de pantalla esto es UNA lista de criterios, no tres listas. Las
              filas son solo layout. */}
          <div role="list" className="flex flex-col items-center gap-2">
            {rows.map((row, r) => (
              // flex-wrap: en una pantalla de 375 px una fila de cinco no entra
              // y prefiere partirse antes que desbordar.
              <div key={r} className="flex max-w-full flex-wrap justify-center gap-2">
                {row.center ? (
                  <>
                    {row.items.slice(0, Math.ceil(row.items.length / 2)).map((it) => (
                      <Card key={it.label} item={it} />
                    ))}
                    <BrandCard />
                    {row.items.slice(Math.ceil(row.items.length / 2)).map((it) => (
                      <Card key={it.label} item={it} />
                    ))}
                  </>
                ) : (
                  row.items.map((it) => <Card key={it.label} item={it} />)
                )}
              </div>
            ))}
          </div>
        </MotionWrapper>

        <MotionWrapper direction="up" delay={0.1} className="min-w-0">
          <div className="text-center lg:text-left">
            {/* Los primitivos centran por defecto; acá se alinean a la izquierda
                en desktop porque el texto convive con el racimo. */}
            {block.eyebrow && (
              <div className="lg:[&>div]:justify-start">
                <Eyebrow accent="tertiary">{block.eyebrow}</Eyebrow>
              </div>
            )}
            <Heading content={block.heading} className="lg:mx-0 lg:text-left" />
            {block.lede && (
              <div className="lg:[&>p]:mx-0 lg:[&>p]:text-left">
                <Lede>{block.lede}</Lede>
              </div>
            )}
            {block.cta && (
              <div className="mt-7">
                <Button cta={block.cta} variant="outline" />
              </div>
            )}
            {block.note && <p className="mt-5 text-sm text-faint">{block.note}</p>}
          </div>
        </MotionWrapper>
      </div>
    </Section>
  )
}
