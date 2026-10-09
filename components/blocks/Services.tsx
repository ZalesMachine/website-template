// components/blocks/Services.tsx
// Qué se vende, en unidades comprables.
//
// Diferencia con Solution, que a veces se confunden: Solution explica CÓMO
// funciona lo que hacés, Services explica QUÉ le estás vendiendo. Un visitante
// puede entender el método y seguir sin saber qué está comprando exactamente, y
// eso frena la decisión.
//
// Cabecera de la tarjeta, de más a menos identidad (ver ServiceItem):
//  · ilustración propia: ocupa el ancho y crece apenas al pasar el mouse.
//  · sublogo de la unidad (un cliente): la marca real dice qué es la unidad y de
//    paso construye la marca; un icono genérico al lado de eso se lee como
//    plantilla.
//  · icono del registro, en una ficha del acento.
//
// Los bullets van cortos, tres o cuatro por servicio. Una lista de diez deja de
// leerse y la información que importaba se pierde entre relleno.

import Image from 'next/image'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { ServiceItem, ServicesBlock } from '@/config/blocks/services'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'

/**
 * Columnas según la cantidad. Fija en tres, cuatro items quedaban 3 + 1 y la
 * última tarjeta sola se lee como un error de maquetado; dos items en tres
 * columnas dejaban un hueco a la derecha.
 */
function gridCols(n: number): string {
  if (n === 2) return 'sm:grid-cols-2'
  if (n % 4 === 0) return 'sm:grid-cols-2 lg:grid-cols-4'
  return 'sm:grid-cols-2 lg:grid-cols-3'
}

function Card({ item }: { item: ServiceItem }) {
  const a = accentClass[item.accent]

  return (
    <article className="edge-top group flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover">
      {item.image && (
        <div className="flex h-36 items-center justify-center bg-background/60 px-4">
          <Image
            src={item.image.src}
            // La ilustración es decorativa: el título dice de qué se trata, y
            // describirla de nuevo hace que un lector de pantalla repita todo.
            alt=""
            width={item.image.width ?? 200}
            height={item.image.height ?? 200}
            unoptimized
            className="h-24 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        {!item.image &&
          (item.logo ? (
            <div className="flex h-14 items-center">
              {/* `self-start` y object-contain no son decorativos: en una
                  columna flex, un <img> con width:auto se estira al ancho del
                  contenedor y con la altura fija el logo sale deformado. */}
              <Image
                src={item.logo.src}
                alt={item.logo.alt}
                width={item.logo.width ?? 220}
                height={item.logo.height ?? 132}
                unoptimized
                className="max-h-14 w-auto max-w-[150px] self-start object-contain object-left"
              />
            </div>
          ) : item.icon ? (
            <span className={`inline-flex w-fit rounded-lg p-3 ${a.bgSoft} ${a.text}`}>
              <Icon name={item.icon} size={22} />
            </span>
          ) : (
            <span aria-hidden="true" className={`h-1 w-8 rounded-full ${a.bg}`} />
          ))}
        {item.image && <span aria-hidden="true" className={`h-1 w-8 rounded-full ${a.bg}`} />}

        <h3 className="mt-5 text-lg font-semibold leading-snug text-heading">{item.title}</h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">{item.text}</p>

        {item.bullets && item.bullets.length > 0 && (
          <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
            {item.bullets.map((b) => (
              <li key={b} className="flex min-w-0 items-start gap-2.5 text-sm text-body">
                <span aria-hidden="true" className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`} />
                <span className="min-w-0">{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export function Services({ block }: { block: ServicesBlock; lang: Lang }) {
  return (
    <Section id={block.id ?? 'services'} aura="none">
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" />

      <div className={`grid gap-5 ${gridCols(block.items.length)}`}>
        {block.items.map((item, i) => (
          <MotionWrapper key={item.title} delay={(i % 4) * 0.07} className="h-full min-w-0">
            <Card item={item} />
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
