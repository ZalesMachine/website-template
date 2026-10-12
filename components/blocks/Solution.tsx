// components/blocks/Solution.tsx
// Cómo funciona. Tres formas de contarlo (ver config/blocks/solution.ts).
//
// Tres capas y no cinco en cualquiera de las tres: tres es lo que una persona
// retiene después de leer una vez, y el objetivo de esta sección es que se
// pueda repetir en la reunión interna donde deciden.
//
//  · layers: los haces animados que bajan de cada capa al resultado no son
//    decoración. Comunican que las capas alimentan una salida común; sin ellos
//    son tres tarjetas sueltas.
//  · stepper (un cliente): UNA pieza protagonista y el resto callado. El panel de
//    la demo es lo único con peso, porque es lo único que muestra el producto
//    funcionando; los pasos van en una línea de tiempo sin marco, que explica
//    sin pelear. Dos bloques del mismo peso compitiendo fue la versión que no
//    funcionó.
//  · hub: el patrón hub-and-spoke de libro, dibujado. Muchas cosas
//    entran, un solo lugar las procesa y sale algo resuelto. El diagrama dice
//    en un vistazo lo que tres párrafos explican peor; los pasos van abajo
//    como texto, para quien quiere el detalle.
//
// Server component. La demo es la única hoja de cliente.

import Image from 'next/image'
import { ConversationDemo } from '@/components/ui/ConversationDemo'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import { StepVisual } from '@/components/ui/StepVisual'
import type { SolutionBlock } from '@/config/blocks/solution'
import { site } from '@/config/site.config'
import { accentClass } from '@/config/theme.config'
import type { AccentRole, Lang, Logo, SplitHeading } from '@/config/types'

const ROLES = ['primary', 'secondary', 'tertiary'] as const
const roleAt = (accent: AccentRole | undefined, i: number): AccentRole => accent ?? ROLES[i % 3]

type Layer = SolutionBlock['layers'][number]
type Hub = NonNullable<SolutionBlock['hub']>

/** El resultado como texto con destacado, venga como string o como SplitHeading. */
function OutcomeText({ outcome }: { outcome: string | SplitHeading }) {
  if (typeof outcome === 'string') return <>{outcome}</>
  return (
    <>
      {outcome.before}
      <span className="gradient-text">{outcome.highlight}</span>
      {outcome.after}
    </>
  )
}

// ─── layers ─────────────────────────────────────────────────────────────────

function Layers({ block }: { block: SolutionBlock }) {
  return (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {block.layers.map((layer, i) => {
          const a = accentClass[roleAt(layer.accent, i)]
          return (
            <MotionWrapper key={layer.name} delay={i * 0.1} className="h-full min-w-0">
              <div className="flex h-full flex-col">
                <div className="gradient-card flex flex-1 flex-col gap-3 rounded-card p-6">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${a.dot}`} />
                    <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${a.text}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-heading">{layer.name}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{layer.text}</p>
                </div>

              </div>
            </MotionWrapper>
          )
        })}
      </div>

      {block.outcome && (
        <>
          {/* El conector: una bajada por capa, un riel que las une y una sola
              línea al resultado. Comunica que las capas confluyen en una salida
              común. Va en la misma grilla que las tarjetas para que cada bajada
              caiga en el centro exacto de su columna; el riel arranca y termina
              en esos centros: (100% - 2 gaps) / 6. En mobile las tarjetas van
              apiladas y el conector no tiene sentido. */}
          <div aria-hidden="true" className="relative hidden h-16 md:block">
            <div className="grid h-8 grid-cols-3 gap-5">
              {block.layers.map((layer, i) => (
                <div key={layer.name} className="relative flex justify-center">
                  <span className="h-full w-px bg-line-strong" />
                  <span className={`beam-v absolute inset-y-0 ${accentClass[roleAt(layer.accent, i)].text}`} />
                </div>
              ))}
            </div>
            <span className="absolute left-[calc((100%-2.5rem)/6)] right-[calc((100%-2.5rem)/6)] top-8 h-px bg-line-strong" />
            <span className="beam-h absolute left-[calc((100%-2.5rem)/6)] right-[calc((100%-2.5rem)/6)] top-8 text-primary" />
            <span className="absolute bottom-0 left-1/2 top-8 w-px bg-line-strong" />
            <span className="beam-v absolute bottom-0 left-1/2 top-8 -translate-x-1/2 text-primary" />
          </div>
          <div className="h-5 md:hidden" />
        <MotionWrapper direction="up" delay={0.3}>
          <div className="mx-auto max-w-2xl">
            <div className="gradient-card rounded-card px-6 py-5 text-center">
              <p className="font-mono text-[13px] leading-relaxed text-body md:text-sm">
                <OutcomeText outcome={block.outcome} />
              </p>
            </div>
          </div>
        </MotionWrapper>
        </>
      )}
    </>
  )
}

// ─── stepper ────────────────────────────────────────────────────────────────

/** La línea de tiempo. La regla vertical conecta los pasos, que es lo que tres
 *  cajas sueltas intentaban decir sin lograrlo. */
function Timeline({ layers }: { layers: Layer[] }) {
  return (
    <ol className="relative">
      {layers.map((layer, i) => {
        const last = i === layers.length - 1
        return (
          <li key={layer.name} className="relative flex gap-5 pb-9 last:pb-0">
            {!last && <span aria-hidden="true" className="absolute bottom-1 left-[19px] top-11 w-px bg-line" />}
            <span className="relative z-10 grid h-10 w-10 shrink-0 place-content-center rounded-full border border-primary/30 bg-background font-mono text-[11px] text-primary-strong shadow-[0_2px_10px_var(--accent-primary-22)]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1 pt-1.5">
              <h3 className="text-lg font-semibold tracking-tight text-heading md:text-xl">{layer.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{layer.text}</p>
              {layer.visual && <StepVisual kind={layer.visual} accent={roleAt(layer.accent, i)} />}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/**
 * El cierre de stepper y hub. Marco fino que late y un punto "en vivo"
 * adelante: un rectángulo de color macizo se leía como banner pegado al final
 * y competía con la demo de arriba.
 */
function LiveOutcome({ outcome, label }: { outcome: string | SplitHeading; label?: string }) {
  return (
    <MotionWrapper direction="up" delay={0.25}>
      <div className="relative mt-12 overflow-hidden rounded-card border border-primary/30 bg-background px-6 py-9 md:px-12 md:py-12">
        <span aria-hidden="true" className="pulse-frame absolute inset-0 rounded-card" />
        <div className="relative flex flex-col items-center gap-5 text-center">
          {label && (
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary-strong" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary-strong">{label}</span>
            </span>
          )}
          <p className="mx-auto max-w-3xl text-2xl font-semibold tracking-tight text-heading [text-wrap:balance] md:text-4xl">
            <OutcomeText outcome={outcome} />
          </p>
        </div>
      </div>
    </MotionWrapper>
  )
}

function Stepper({ block }: { block: SolutionBlock }) {
  return (
    <>
      {block.demo ? (
        // items-stretch: el panel estira hasta el alto de la línea de tiempo.
        // Flotando en el medio, con aire arriba y abajo, las dos columnas no
        // se leían como un par.
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:items-stretch lg:gap-16">
          <MotionWrapper direction="up" className="h-full min-w-0">
            <ConversationDemo content={block.demo} />
          </MotionWrapper>
          <MotionWrapper direction="up" delay={0.12} className="min-w-0">
            <Timeline layers={block.layers} />
          </MotionWrapper>
        </div>
      ) : (
        <MotionWrapper direction="up" className="mx-auto max-w-2xl">
          <Timeline layers={block.layers} />
        </MotionWrapper>
      )}
      {block.outcome && <LiveOutcome outcome={block.outcome} label={block.outcomeLabel} />}
    </>
  )
}

// ─── hub ────────────────────────────────────────────────────────────────────

/** Columnas por cantidad, escritas enteras para que Tailwind las encuentre. */
const LG_COLS: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
}

/**
 * Una franja de cables.
 *
 * Cada tramo vive en su PROPIA franja de alto fijo, en vez de un SVG grande
 * posicionado sobre todo el diagrama. En un sitio esa versión se rompió apenas se
 * agregó una fila: el contenedor creció, el SVG se estiró con él y los trazos
 * terminaron atravesando las tarjetas. Con franjas propias el trazo empieza y
 * termina donde tiene que hacerlo sin importar qué se agregue.
 *
 * Los extremos caen en el centro de cada columna de la grilla de arriba (o de
 * abajo), que tiene una columna por item en desktop.
 */
function Wires({ count, direction, tone }: { count: number; direction: 'in' | 'out'; tone: string }) {
  const paths = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.5) * 1000) / count
    return direction === 'in' ? `M ${x} 0 C ${x} 62, 500 38, 500 100` : `M 500 0 C 500 62, ${x} 38, ${x} 100`
  })
  return (
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className={`h-full w-full ${tone}`} aria-hidden="true">
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          className="flow-line"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </svg>
  )
}

/** Una fila de logos en tarjeta. Sin `src`, el nombre en texto. */
function LogoRow({ items, cols, delay = 0, compact = false }: { items: Logo[]; cols: string; delay?: number; compact?: boolean }) {
  return (
    <ul className={`grid w-full gap-2.5 ${cols}`}>
      {items.map((logo, i) => (
        <li key={logo.name} className="min-w-0">
          <div
            className={`rise flex items-center justify-center rounded-xl border border-line bg-background px-3 ${
              compact ? 'h-[52px]' : 'h-[62px]'
            }`}
            style={{ ['--rise-delay' as string]: `${delay + i * 70}ms` }}
          >
            {logo.src ? (
              <Image
                src={logo.src}
                alt={logo.name}
                width={120}
                height={62}
                unoptimized
                className={`w-auto max-w-full object-contain ${compact ? 'max-h-7' : 'max-h-9'}`}
              />
            ) : (
              <span className="truncate text-[13px] font-semibold text-body">{logo.name}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

function HubDiagram({ hub }: { hub: Hub }) {
  const alt = hub.center?.label ?? site.brand.name
  // Con logo invertido, el centro va sobre el acento (es para fondos del color
  // opuesto). Sin él, va el isologo sobre la superficie: el logo común encima
  // del acento se pierde.
  const inverse = site.brand.logoInverse
  const logo = inverse ?? site.brand.mark ?? site.brand.logo
  const nIn = hub.inputs.length
  const nOut = hub.outputs.length
  // Más de seis por fila no entra con cables legibles: se apila sin cables.
  const wiresIn = nIn > 0 && nIn <= 6
  const wiresOut = nOut > 0 && nOut <= 6

  return (
    <MotionWrapper direction="up">
      <div className="rounded-card border border-line bg-surface px-4 py-8 md:px-10 md:py-10">
        <LogoRow items={hub.inputs} cols={`grid-cols-2 sm:grid-cols-3 ${LG_COLS[nIn] ?? 'lg:grid-cols-6'}`} />

        {/* Los cables solo en desktop: en mobile las columnas se apilan y las
            curvas apuntarían a cualquier lado. */}
        {wiresIn && (
          <div className="hidden h-20 lg:block">
            <Wires count={nIn} direction="in" tone="text-primary" />
          </div>
        )}
        <div className={wiresIn ? 'h-8 lg:hidden' : 'h-8'} />

        <div className="flex justify-center">
          <div
            className={`rounded-2xl px-10 py-6 text-center ${
              inverse
                ? 'bg-primary-strong shadow-[0_14px_40px_var(--accent-primary-22)]'
                : 'border border-primary/30 bg-background shadow-card'
            }`}
          >
            <Image src={logo} alt={alt} width={200} height={58} unoptimized className="mx-auto h-9 w-auto md:h-11" />
            {hub.center?.sub && (
              <p className={`mt-2 text-[13px] ${inverse ? 'text-on-primary/80' : 'text-muted'}`}>{hub.center.sub}</p>
            )}
          </div>
        </div>

        {wiresOut && (
          <div className="hidden h-20 lg:block">
            <Wires count={nOut} direction="out" tone="text-secondary" />
          </div>
        )}
        <div className={wiresOut ? 'h-8 lg:hidden' : 'h-8'} />

        <ul className={`grid w-full grid-cols-2 gap-2.5 ${LG_COLS[nOut] ?? 'lg:grid-cols-6'}`}>
          {hub.outputs.map((out, i) => (
            <li key={out.label} className="min-w-0">
              <div
                className="rise flex h-full min-h-[62px] items-center justify-center gap-2.5 rounded-xl border border-secondary/25 bg-secondary/10 px-3 py-2 text-center text-[13px] font-semibold leading-snug text-secondary"
                style={{ ['--rise-delay' as string]: `${400 + i * 70}ms` }}
              >
                {out.icon && <Icon name={out.icon} size={17} className="shrink-0" />}
                <span className="min-w-0">{out.label}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* La fila extra, pegada a las salidas y fuera de la zona de cables,
            así no los estira. */}
        {hub.row && hub.row.items.length > 0 && (
          <div className="mt-9 border-t border-line pt-7">
            <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              {hub.row.label}
            </p>
            <div className="mx-auto max-w-lg">
              <LogoRow items={hub.row.items} cols="grid-cols-2 sm:grid-cols-4" delay={700} compact />
            </div>
          </div>
        )}
      </div>
    </MotionWrapper>
  )
}

function HubVariant({ block }: { block: SolutionBlock }) {
  return (
    <>
      {block.hub && <HubDiagram hub={block.hub} />}

      {/* Los pasos, abajo y como texto: el diagrama ya dijo qué hace, esto es
          para quien quiere el detalle de cómo se llega. */}
      {block.layers.length > 0 && (
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {block.layers.map((layer, i) => {
            const a = accentClass[roleAt(layer.accent, i)]
            return (
              <MotionWrapper key={layer.name} delay={i * 0.1} className="h-full min-w-0">
                <div className="flex h-full flex-col gap-3 border-t-2 border-line pt-5 transition-colors hover:border-primary">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-[12px] font-semibold ${a.bgSoft} ${a.text}`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="min-w-0 text-[17px] font-semibold text-heading">{layer.name}</h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted">{layer.text}</p>
                </div>
              </MotionWrapper>
            )
          })}
        </div>
      )}

      {block.outcome && <LiveOutcome outcome={block.outcome} label={block.outcomeLabel} />}
    </>
  )
}

// ─── el bloque ──────────────────────────────────────────────────────────────

export function Solution({ block }: { block: SolutionBlock; lang: Lang }) {
  const variant = block.variant ?? 'layers'
  return (
    <Section id={block.id ?? 'solution'} aura={variant === 'stepper' ? 'dots' : 'section'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="tertiary" />
      {variant === 'stepper' ? (
        <Stepper block={block} />
      ) : variant === 'hub' ? (
        <HubVariant block={block} />
      ) : (
        <Layers block={block} />
      )}
    </Section>
  )
}
