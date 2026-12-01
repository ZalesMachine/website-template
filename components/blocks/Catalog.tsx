// components/blocks/Catalog.tsx
// Una colección (líneas, divisiones, productos) en dos formas.
//
//  · 'cards' → el índice: tarjetas que llevan al ancla de cada item.
//  · 'full'  → el detalle: cada item desplegado, con su texto, sus
//              características y las marcas con las que opera.
//
// Las dos leen el MISMO array. Es a propósito: cuando el índice y el detalle
// se escriben por separado, el nombre o el resumen de un item quedan distintos
// entre los dos y nadie se da cuenta hasta que lo señala un cliente.
//
// Portado de las divisiones de un sitio de seguros. Todo lo que allá era texto fijo
// ("Ver la línea", "Coberturas", "Compañías con las que trabajamos") ahora es
// un campo del bloque, y lo que era propio del rubro (la marca con fondo
// oscuro, el alcance bróker o grupo) quedó afuera: eso se resuelve en el
// config armando dos bloques, no con una bandera en el componente.

import type { CSSProperties } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import { LogoMark } from '@/components/ui/LogoMark'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Section, SectionHeader, headingText } from '@/components/ui/Section'
import type { CatalogBlock, CatalogItem } from '@/config/blocks/catalog'
import { accentClass } from '@/config/theme.config'
import type { Img, Lang } from '@/config/types'

/** El logo de la marca propia de un item. */
function BrandLogo({ logo, className }: { logo: Img; className: string }) {
  // `self-start` y object-contain no son decorativos: en una columna flex, un
  // <img> con width:auto se estira al ancho del contenedor por el
  // align-items:stretch por defecto, y con la altura fija sale deformado.
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width ?? 260}
      height={logo.height ?? 160}
      unoptimized
      className={`${className} w-auto max-w-[170px] self-start object-contain object-left`}
    />
  )
}

function cardCols(n: number): string {
  if (n === 2) return 'sm:grid-cols-2'
  if (n % 4 === 0) return 'sm:grid-cols-2 lg:grid-cols-4'
  return 'sm:grid-cols-2 lg:grid-cols-3'
}

/** Tarjeta del índice. Toda la tarjeta es el link: es el blanco más grande. */
function Card({ item, href, kicker, moreLabel }: { item: CatalogItem; href: string; kicker?: string; moreLabel?: string }) {
  const a = accentClass[item.accent]

  return (
    <a
      href={href}
      className="edge-top group flex h-full min-w-0 flex-col gap-3 overflow-hidden rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover"
    >
      {/* La marca cuando existe; si no, icono y etiqueta. Con logo no se pone
          la etiqueta: la tarjeta ya dice el nombre abajo. */}
      {item.logo ? (
        <BrandLogo logo={item.logo} className="h-9" />
      ) : (
        (item.icon || kicker) && (
          <span className="flex min-w-0 items-center gap-2.5">
            {item.icon && (
              <span className={`inline-flex shrink-0 rounded-lg p-2 ${a.bgSoft} ${a.text}`}>
                <Icon name={item.icon} size={18} />
              </span>
            )}
            {kicker && (
              <span className={`min-w-0 font-mono text-[11px] uppercase tracking-[0.14em] ${a.text}`}>{kicker}</span>
            )}
          </span>
        )
      )}

      <h3 className="text-lg font-semibold leading-snug text-heading">{item.name}</h3>
      <p className="flex-1 text-[15px] leading-relaxed text-muted">{item.summary}</p>

      {item.metric && <p className={`text-[13px] font-semibold ${a.text}`}>{item.metric}</p>}

      {moreLabel && (
        <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary-strong">
          {moreLabel}
          <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </a>
  )
}

/** Las características de un item, con icono. */
function Features({ item, label }: { item: CatalogItem; label?: string }) {
  if (!item.features?.length) return null
  const a = accentClass[item.accent]

  return (
    <div>
      {label && <p className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">{label}</p>}
      {/* Con icono y no como viñetas: los nombres técnicos ("Cauciones",
          "OEE por turno") solo los entiende quien ya sabe del rubro, y un
          icono al lado se lee antes que el texto. */}
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {item.features.map((feature) => (
          <li
            key={feature.label}
            className="flex min-w-0 items-center gap-3 rounded-lg border border-line bg-background px-3.5 py-2.5"
          >
            <span className={`inline-flex shrink-0 rounded-md p-1.5 ${a.bgSoft} ${a.text}`}>
              <Icon name={feature.icon} size={16} />
            </span>
            <span className="min-w-0 text-[14px] font-medium text-body">{feature.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Las marcas con las que opera un item. */
function Partners({ item, label, spaced }: { item: CatalogItem; label?: string; spaced: boolean }) {
  if (!item.partners?.length) return null

  return (
    <div className={spaced ? 'mt-9' : ''}>
      {label && <p className="mb-5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">{label}</p>}
      <ul className="flex flex-wrap items-center gap-3">
        {item.partners.map((partner) => (
          <li
            key={partner.name}
            className="group/logo flex h-16 w-[132px] min-w-0 items-center justify-center rounded-lg border border-line bg-background px-3"
          >
            <LogoMark logo={partner} imgClassName="max-h-11 w-auto max-w-full" textClassName="text-[13px]" />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Un item desplegado, con su ancla. */
function Detail({ item, index, block }: { item: CatalogItem; index: number; block: CatalogBlock }) {
  const a = accentClass[item.accent]
  // Se alternan los lados para que seis bloques seguidos no se lean como una
  // sola pared de texto.
  const flip = index % 2 === 1
  const hasAside = Boolean(item.image || item.features?.length || item.partners?.length)

  return (
    <div id={item.slug} className="border-t border-line py-12 first:border-t-0 first:pt-4 md:py-16">
      <div className={`grid items-stretch gap-8 lg:gap-12 ${hasAside ? 'lg:grid-cols-2' : ''}`}>
        <MotionWrapper direction={flip ? 'left' : 'right'} className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
          {/* Con logo no se repite el nombre de la marca al lado: el logo ya lo
              dice, y repetirlo se lee como un error de maquetado. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {item.logo ? (
              <BrandLogo logo={item.logo} className="h-11" />
            ) : (
              <>
                {item.icon && (
                  <span className={`inline-flex rounded-lg p-2 ${a.bgSoft} ${a.text}`}>
                    <Icon name={item.icon} size={22} />
                  </span>
                )}
                {block.kicker && (
                  <span className={`font-mono text-[11.5px] uppercase tracking-[0.16em] ${a.text}`}>{block.kicker}</span>
                )}
              </>
            )}
          </div>

          <h3 className="mt-4 text-2xl font-semibold text-heading md:text-3xl">{item.name}</h3>

          {(item.body ?? [item.summary]).map((paragraph) => (
            <p key={paragraph} className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
              {paragraph}
            </p>
          ))}

          {item.metric && (
            <p
              className={`mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[15px] font-semibold ${a.borderSoft} ${a.bgSoft} ${a.text}`}
            >
              <Icon name="trending-up" size={17} />
              {item.metric}
            </p>
          )}

          {block.detailCta && (
            <div className="mt-7">
              <Button cta={block.detailCta} />
            </div>
          )}
        </MotionWrapper>

        {hasAside && (
          <MotionWrapper
            direction={flip ? 'right' : 'left'}
            delay={0.05}
            className={`flex min-w-0 flex-col gap-7 ${flip ? 'lg:order-1' : ''}`}
          >
            {item.image && (
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width ?? 720}
                height={item.image.height ?? 480}
                unoptimized
                className="h-auto w-full rounded-card border border-line object-cover"
              />
            )}
            {Boolean(item.features?.length || item.partners?.length) && (
              <div className="flex flex-1 flex-col justify-center rounded-card border border-line bg-surface p-5 shadow-card sm:p-6 md:p-7">
                <Features item={item} label={block.featuresLabel} />
                <Partners item={item} label={block.partnersLabel} spaced={Boolean(item.features?.length)} />
              </div>
            )}
          </MotionWrapper>
        )}
      </div>
    </div>
  )
}

export function Catalog({ block }: { block: CatalogBlock; lang: Lang }) {
  const { items, variant = 'cards' } = block
  const id = block.id ?? 'catalog'

  if (variant === 'cards') {
    const base = block.detailPath ?? ''
    return (
      <Section id={id}>
        <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} />
        <ul className={`grid gap-5 ${cardCols(items.length)}`}>
          {items.map((item, i) => (
            <li key={item.slug} className="min-w-0">
              <MotionWrapper direction="up" delay={(i % 4) * 0.06} className="h-full">
                {block.beam ? (
                  <div className="beam-panel h-full" style={{ '--beam-delay': `${i * -2.8}s` } as CSSProperties}>
                    <Card item={item} href={item.href ?? `${base}#${item.slug}`} kicker={block.kicker} moreLabel={block.moreLabel} />
                  </div>
                ) : (
                  <Card item={item} href={item.href ?? `${base}#${item.slug}`} kicker={block.kicker} moreLabel={block.moreLabel} />
                )}
              </MotionWrapper>
            </li>
          ))}
        </ul>
      </Section>
    )
  }

  return (
    <Section id={id} aura="none">
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} />

      {/* Pastillas que llevan a cada parte en la misma página. Centradas y en
          color de marca, para que se lean como el índice de la sección y no
          como migas de pan. En mobile se desplazan de costado en vez de
          apilarse en cuatro filas. */}
      <nav aria-label={block.navLabel ?? headingText(block.heading)} className="mb-6 overflow-x-auto">
        <ul className="flex w-max min-w-full justify-center gap-2 px-1 pb-1">
          {items.map((item) => (
            <li key={item.slug}>
              <a
                href={`#${item.slug}`}
                className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border border-primary/40 bg-primary/[0.07] px-4 text-[13px] font-semibold text-primary-strong transition-colors hover:bg-primary-strong hover:text-on-primary"
              >
                {item.short ?? item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        {items.map((item, i) => (
          <Detail key={item.slug} item={item} index={i} block={block} />
        ))}
      </div>
    </Section>
  )
}
