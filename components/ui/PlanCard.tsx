// components/ui/PlanCard.tsx
// La tarjeta de un plan de precios.
//
// Sin hooks y sin texto propio: la usa el server component de Pricing cuando
// los precios son fijos, y la hoja de cliente BillingPlans cuando hay
// conmutador. El precio entra ya armado (`price`), porque cómo se dibuja el
// número depende de cuál de los dos la está usando.
//
// Los rótulos de interfaz (la insignia del plan destacado, el aviso de dato sin
// confirmar) entran por `labels` desde ui(lang): adentro de un componente de
// cliente no se puede llamar a ui() sin meter el config entero en el bundle.

import { ArrowDown, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'
import { PLACEHOLDER_DIM, PlaceholderMark } from '@/components/ui/PlaceholderMark'
import { Button } from '@/components/ui/Section'
import type { PricingPlan } from '@/config/blocks/pricing'
import { accentClass } from '@/config/theme.config'

export type PlanLabels = { popular: string; placeholder: string }

/** Grilla según cuántos planes hay. Tres es el máximo que se compara de un vistazo. */
export function planCols(n: number): string {
  if (n === 1) return 'md:mx-auto md:max-w-md md:grid-cols-1'
  if (n === 2) return 'md:mx-auto md:max-w-4xl md:grid-cols-2'
  if (n === 4) return 'md:grid-cols-2 xl:grid-cols-4'
  return 'md:grid-cols-2 lg:grid-cols-3'
}

export function PlanCard({
  plan,
  price,
  unit,
  labels,
}: {
  plan: PricingPlan
  /** El precio ya dibujado (texto fijo o número animado). */
  price: ReactNode
  unit?: string
  labels: PlanLabels
}) {
  // El destacado lleva el acento de acción; el resto, el de apoyo. Así el ojo
  // distingue el plan que querés vender sin leer la insignia.
  const a = accentClass[plan.featured ? 'primary' : 'secondary']

  return (
    <div
      className={`relative flex h-full min-w-0 flex-col rounded-card p-6 md:p-7 ${
        plan.featured ? 'gradient-card ring-2 ring-primary/40' : 'border border-line bg-surface shadow-card'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">{plan.name}</h3>
        {plan.featured && (
          <span className="shrink-0 rounded-full bg-primary-strong px-3 py-1 text-[11px] font-semibold text-on-primary">
            {labels.popular}
          </span>
        )}
      </div>

      <div className={`mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 ${plan.placeholder ? PLACEHOLDER_DIM : ''}`}>
        {price}
        {unit && <span className="font-mono text-[12px] text-faint">{unit}</span>}
      </div>
      {plan.placeholder && <PlaceholderMark label={labels.placeholder} className="mt-2" />}

      <p className="mt-3 text-[15px] leading-relaxed text-muted">{plan.text}</p>

      {/* La garantía en una línea, como sello que lleva al bloque que la
          explica (ZalesMachine). El detalle no va acá: la tarjeta ya tiene
          bastante. */}
      {plan.guarantee && (
        <a
          href={plan.guarantee.href}
          className="group mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5 text-[12.5px] font-medium leading-snug text-primary-strong transition-colors hover:border-primary/60 hover:bg-primary/15"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-primary shadow-[0_0_6px_var(--accent-primary)]" />
          {plan.guarantee.label}
          <ArrowDown size={13} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>
      )}

      <ul className="mt-6 flex flex-col gap-2.5">
        {plan.features.map((f) => {
          const text = typeof f === 'string' ? f : f.text
          const icon = typeof f === 'string' ? undefined : f.icon
          return (
            // min-w-0 en el texto: un nombre de producto largo no rompe línea
            // solo e inflaría el ancho de toda la grilla en mobile.
            <li key={text} className="flex items-start gap-2.5 text-sm text-body">
              {icon ? (
                <Icon name={icon} size={17} className={`mt-0.5 shrink-0 ${a.text}`} />
              ) : (
                <Check size={16} aria-hidden="true" className={`mt-0.5 shrink-0 ${a.text}`} />
              )}
              <span className="min-w-0">{text}</span>
            </li>
          )
        })}
      </ul>

      {/* "Todo lo del plan anterior, más:". Evita repetir la lista entera en
          cada plan, que es lo que vuelve ilegible una tabla de precios. */}
      {plan.includes && (
        <div className="mt-6 border-t border-line pt-5">
          <h4 className="text-sm font-semibold text-heading">{plan.includes.title}</h4>
          <ul className="mt-3 flex flex-col gap-2">
            {plan.includes.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-content-center rounded-full ${a.bgSoft}`}>
                  <Check size={12} aria-hidden="true" className={a.text} />
                </span>
                <span className="min-w-0 text-sm text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex flex-col gap-2.5 pt-7">
        <Button cta={plan.cta} variant={plan.featured ? 'solid' : 'outline'} className="w-full" />
        {plan.note && <p className="text-center font-mono text-[11px] text-faint">{plan.note}</p>}
      </div>
    </div>
  )
}

/** Clase del número grande, compartida por el texto fijo y el animado. */
export const PRICE_CLASS = 'text-3xl font-semibold tracking-tight text-heading md:text-4xl'
export const CURRENCY_CLASS = 'text-xl font-semibold text-heading'
