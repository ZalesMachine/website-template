// components/blocks/Cases.tsx
// Casos con resultado, no con adjetivos.
//
// El resultado va PRIMERO y en grande, y el QUÉ va en una burbuja de color
// pegada al número. "7 veces menos" solo no dice nada; "7 veces menos ·
// tiempo de cierre" es la frase entera, y la burbuja hace que se lean como una
// unidad y no como un número y un subtítulo suelto.
//
// Existe aparte de Testimonials porque un testimonio dice que el producto
// gusta, y eso no es lo mismo que decir qué cambió.
//
// 'carousel' (ZalesMachine): en desktop, una cinta que corre sola y se frena
// con el mouse; en mobile, un carrusel nativo que se desliza tarjeta por
// tarjeta, sin animación ni copias (ver app/styles/logos-cases.css). La
// animación en un teléfono pelea con el dedo, y esperar que pase la tarjeta
// que querés leer es fricción.
//
// Sin modal de "vista rápida", aunque el de ZalesMachine lo tenía: la tarjeta
// ya muestra el resultado, y lo que sigue es el caso completo, que tiene que
// ser una página con URL propia para que Google la encuentre. Un modal en el
// medio es un click más, un foco que atrapar y contenido sin dirección.

import { ArrowRight } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { LogoMark } from '@/components/ui/LogoMark'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { PLACEHOLDER_DIM, PlaceholderMark } from '@/components/ui/PlaceholderMark'
import { Button, CONTAINER, Section, SectionHeader } from '@/components/ui/Section'
import type { CaseItem, CasesBlock } from '@/config/blocks/cases'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

/** Ancho de una tarjeta del carrusel más su margen, en px. Base del cálculo
 *  de repeticiones; tiene que coincidir con `w-[340px] mr-5` de abajo. */
const CARD = 360

/** Ancho mínimo de medio track, en px: cubre pantallas ultrawide. */
const MIN_HALF = 2600

/** Segundos por tarjeta: la velocidad es la misma con tres casos o con veinte. */
const SECONDS_PER_CARD = 7

function Card({
  item,
  caseLabel,
  placeholder,
  clone = false,
}: {
  item: CaseItem
  caseLabel?: string
  /** Texto del aviso de dato sin confirmar (solo en desarrollo). */
  placeholder: string
  /** Copia del carrusel: sin título, sin link y fuera del foco. */
  clone?: boolean
}) {
  const a = accentClass[item.accent]
  // En la copia el título es un div: los crawlers ven cada h3 una sola vez.
  const TitleTag = clone ? 'div' : 'h3'
  const titleLinked = item.href && !caseLabel && !clone

  return (
    <article className="flex h-full min-w-0 flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-card-hover md:p-7">
      {(item.logo || item.tag) && (
        <div className="group/logo mb-5 flex min-w-0 items-center justify-between gap-3">
          {item.logo ? (
            <LogoMark logo={item.logo} decorative={clone} imgClassName="h-7 w-auto max-w-[130px]" textClassName="text-sm" />
          ) : (
            <span />
          )}
          {item.tag && (
            <span className="min-w-0 truncate font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
              {item.tag}
            </span>
          )}
        </div>
      )}

      {/* Alto mínimo fijo: "Casi cero" entra en una línea y "7 veces menos" en
          dos, así que sin esto la burbuja de cada tarjeta arrancaba a distinta
          altura y las tres se veían desalineadas. */}
      <p
        className={`flex min-h-[4.6rem] items-start font-display text-[2.4rem] font-semibold leading-[1.05] md:min-h-[5.6rem] md:text-[2.8rem] ${a.text}`}
      >
        {item.outcome}
      </p>

      {/* La burbuja: el número dice cuánto, esto dice de qué. Alto fijo por la
          misma razón: un título de dos líneas empujaba el párrafo de esa
          tarjeta por debajo del de las otras. */}
      <TitleTag
        className={`mt-3 flex min-h-[4.1rem] w-full items-center rounded-2xl px-4 py-2.5 text-[14px] font-semibold leading-snug ${a.bgSoft} ${a.text}`}
      >
        {titleLinked ? (
          <a href={item.href} className="underline-offset-4 hover:underline">
            {item.title}
          </a>
        ) : (
          item.title
        )}
      </TitleTag>

      <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{item.text}</p>

      {item.kpis && item.kpis.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-2">
          {item.kpis.slice(0, 2).map((kpi) => (
            <div
              key={kpi.label}
              className={`min-w-0 rounded-lg border border-line bg-background p-3 ${item.kpis?.length === 1 ? 'col-span-2' : ''}`}
            >
              <p className={`text-lg font-semibold leading-tight text-heading ${kpi.placeholder ? PLACEHOLDER_DIM : ''}`}>
                {kpi.value}
              </p>
              <p className="mt-0.5 text-[11.5px] leading-snug text-muted">{kpi.label}</p>
              {kpi.placeholder && !clone && <PlaceholderMark label={placeholder} className="mt-1.5" />}
            </div>
          ))}
        </div>
      )}

      {item.person && (
        <div className="mt-5 flex min-w-0 items-center gap-2.5">
          <Avatar name={item.person.name} photo={item.person.photo} size="sm" />
          <span className="min-w-0 text-xs leading-snug">
            <span className="block truncate font-semibold text-heading">{item.person.name}</span>
            {item.person.role && <span className="block truncate text-muted">{item.person.role}</span>}
          </span>
        </div>
      )}

      {(item.company && !item.logo) || (item.href && caseLabel) ? (
        <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          {item.company && !item.logo && (
            <span className="min-w-0 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">{item.company}</span>
          )}
          {item.href && caseLabel && (
            clone ? (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary-strong">
                {caseLabel}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            ) : (
              <a
                href={item.href}
                className="group/link inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary-strong"
              >
                {caseLabel}
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover/link:translate-x-1"
                />
              </a>
            )
          )}
        </div>
      ) : null}
    </article>
  )
}

function Carousel({ items, caseLabel, placeholder }: { items: CaseItem[]; caseLabel?: string; placeholder: string }) {
  // Mismo cálculo que el carrusel de logos: medio track más ancho que la
  // pantalla más ancha, o el loop muestra un hueco.
  const reps = Math.max(1, Math.ceil(MIN_HALF / Math.max(1, items.length * CARD)))
  const half = Array.from({ length: reps }, () => items).flat()
  const track = [...half, ...half]

  return (
    <div className="marquee cases-carousel">
      <ul
        className="marquee-track flex w-max items-stretch pb-2 pt-2"
        style={{ ['--marquee-duration' as string]: `${half.length * SECONDS_PER_CARD}s` }}
      >
        {track.map((item, i) => {
          const clone = i >= items.length
          return (
            <li
              key={`${item.title}-${i}`}
              // `inert` saca la copia del foco y del árbol de accesibilidad de
              // una vez: con solo aria-hidden, Tab seguía entrando a links que
              // un lector de pantalla no anunciaba.
              inert={clone || undefined}
              data-clone={clone || undefined}
              className="mr-5 w-[340px] max-w-[85vw] flex-none snap-center"
            >
              <Card item={item} caseLabel={caseLabel} placeholder={placeholder} clone={clone} />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Cases({ block, lang }: { block: CasesBlock; lang: Lang }) {
  const placeholder = ui(lang).placeholder
  const variant = block.variant ?? 'grid'
  const id = block.id ?? 'cases'

  const header = (
    <>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" />
      {block.allCases && (
        <MotionWrapper direction="none" className="-mt-4 mb-10 flex justify-center md:-mt-6 md:mb-12">
          <Button cta={block.allCases} variant="outline">
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </MotionWrapper>
      )}
    </>
  )

  if (variant === 'carousel') {
    return (
      <section id={id} className="aura-section py-14 md:py-24">
        <div className={CONTAINER}>{header}</div>
        {/* A todo el ancho, como el carrusel de logos: con margen se lee como
            una lista que se cortó. */}
        <Carousel items={block.items} caseLabel={block.caseLabel} placeholder={placeholder} />
      </section>
    )
  }

  // Dos o cuatro casos en dos columnas: en tres, el cuarto queda solo.
  const cols = block.items.length === 2 || block.items.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'

  return (
    <Section id={id}>
      {header}
      <ul className={`grid gap-5 ${cols}`}>
        {block.items.map((item, i) => (
          <li key={item.title} className="min-w-0">
            <MotionWrapper direction="up" delay={(i % 3) * 0.08} className="h-full">
              <Card item={item} caseLabel={block.caseLabel} placeholder={placeholder} />
            </MotionWrapper>
          </li>
        ))}
      </ul>
    </Section>
  )
}
