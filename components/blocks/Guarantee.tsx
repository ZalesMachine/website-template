// components/blocks/Guarantee.tsx
// La garantía como bloque propio, explicada en pasos.
//
// Es el diferencial que más pesa cuando el comprador ya contrató a alguien que
// prometió de más: la pregunta que se hace no es "¿funciona?" sino "¿cómo te
// compro sin que sea un acto de fe?". Por eso lleva el marco más llamativo del
// sitio (el .gradient-card) y explica CÓMO funciona en el orden en que pasa:
// armamos el objetivo juntos, lo firmamos, y si no se llega, esto es lo que
// hacemos. Sin número, porque el objetivo se arma con los números de cada
// cliente.
//
// El paso final va resaltado y separado de los otros: es la garantía. Los
// pasos previos existen para que se entienda que el objetivo no es arbitrario,
// y por eso van primero.
//
// GuaranteeSeal es la versión de una línea para las tarjetas de precio: lleva
// a este bloque por el ancla (#garantia por defecto). Una garantía que aparece
// donde se decide el precio pesa más que una que hay que ir a buscar.
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, CONTAINER, Chip, Heading, externalProps } from '@/components/ui/Section'
import type { GuaranteeBlock } from '@/config/blocks/guarantee'
import type { Lang } from '@/config/types'

const pad = (n: number) => String(n).padStart(2, '0')

/** Columnas según cuántos pasos hay en total (los previos más la garantía). */
const COLS: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
}

export function Guarantee({ block }: { block: GuaranteeBlock; lang: Lang }) {
  const branches = block.outcome.branches
  const cols = COLS[block.steps.length + 1] ?? 'md:grid-cols-3'

  return (
    <section id={block.id ?? 'garantia'} className="py-12 md:py-16">
      <div className={CONTAINER}>
        <MotionWrapper direction="up">
          <div className="gradient-card relative overflow-hidden rounded-card px-5 py-8 sm:px-8 md:px-12 md:py-12">
            {/* Aura del primario arriba a la izquierda: el bloque tiene que
                verse distinto de las tarjetas de precio que suele tener cerca. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/[0.08] blur-3xl"
            />

            <div className="relative">
              <Chip accent="primary">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_6px_var(--accent-primary)]" />
                {block.chip}
              </Chip>

              <Heading content={block.heading} align="left" className="mt-6" />

              {block.lede && (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{block.lede}</p>
              )}

              <ol className={`mt-10 grid gap-4 ${cols}`}>
                {block.steps.map((s, i) => (
                  <li key={s.title} className="min-w-0 rounded-card border border-line bg-surface p-5 md:p-6">
                    <p className="font-mono text-sm text-primary-strong/80">{pad(i + 1)}</p>
                    <p className="mt-2 text-lg font-semibold text-heading">{s.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </li>
                ))}

                {/* El último paso es la garantía propiamente dicha: va resaltado. */}
                <li className="min-w-0 rounded-card border border-primary/40 bg-primary/[0.06] p-5 md:p-6">
                  <p className="font-mono text-sm text-primary-strong">{pad(block.steps.length + 1)}</p>
                  <p className="mt-2 text-lg font-semibold text-heading">{block.outcome.title}</p>
                  <div className="mt-2 flex flex-col gap-3">
                    {branches.map((b) => (
                      <div key={b.text}>
                        {/* La etiqueta solo aparece con más de una rama: con una
                            sola, nombrar la modalidad es ruido. */}
                        {branches.length > 1 && b.label && (
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary-strong/80">
                            {b.label}
                          </p>
                        )}
                        <p className="mt-1 text-sm leading-relaxed text-body">{b.text}</p>
                      </div>
                    ))}
                  </div>
                </li>
              </ol>

              {(block.finePrint || block.cta || block.link) && (
                <div className="mt-8 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between md:gap-10">
                  {block.finePrint && (
                    <p className="max-w-2xl text-sm leading-relaxed text-muted">{block.finePrint}</p>
                  )}
                  {(block.cta || block.link) && (
                    <div className="flex flex-none flex-col items-start gap-3">
                      {block.cta && (
                        <Button cta={block.cta} className="group">
                          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                            →
                          </span>
                        </Button>
                      )}
                      {block.link && (
                        <a
                          href={block.link.href}
                          {...externalProps(block.link.external)}
                          className="font-mono text-xs text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-primary-strong"
                        >
                          {block.link.label}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}

/**
 * El sello de una línea para una tarjeta de precio. Lleva al bloque de
 * garantía por su ancla. El texto viene del config de la tarjeta (ej. "Con
 * garantía: si no llegamos al objetivo, trabajamos sin cobrar hasta lograrlo").
 */
export function GuaranteeSeal({
  label,
  href = '#garantia',
  className = '',
}: {
  label: string
  href?: string
  className?: string
}) {
  return (
    <a
      href={href}
      className={`group inline-flex w-fit items-center gap-2 rounded-full border border-primary/35 bg-primary/[0.07] px-3 py-1.5 text-[12.5px] font-medium leading-snug text-primary-strong transition-colors hover:border-primary/60 hover:bg-primary/[0.12] ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-primary shadow-[0_0_6px_var(--accent-primary)]" />
      {label}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
        ↓
      </span>
    </a>
  )
}
