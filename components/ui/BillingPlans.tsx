'use client'
// components/ui/BillingPlans.tsx
// Los planes con conmutador mensual / anual (un cliente, adaptado de 21st.dev).
//
// Es la única parte interactiva de Pricing, así que es la única de cliente.
//
// Lo que se corrigió de un cliente:
//  · Sin "Popular", "$" ni "⚠︎" escritos acá: la insignia y el aviso vienen de
//    ui.config, y la moneda del plan (sin moneda, no se inventa una).
//  · El precio llega al HTML del servidor como texto con su valor final.
//    NumberFlow dibuja los dígitos dentro de un shadow DOM, que un crawler sin
//    JavaScript no lee; por eso se monta recién en el cliente, y desde ahí
//    anima cada cambio del conmutador.
//  · El layoutId de la píldora es único por bloque: con dos bloques de
//    precios en la misma página, compartirlo hacía saltar la píldora de uno al
//    otro.

import NumberFlow from '@number-flow/react'
import { motion } from 'framer-motion'
import { useEffect, useId, useState } from 'react'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { CURRENCY_CLASS, PRICE_CLASS, PlanCard, planCols, type PlanLabels } from '@/components/ui/PlanCard'
import type { PricingBlock, PricingPlan } from '@/config/blocks/pricing'
import type { Lang } from '@/config/types'

const LOCALE: Record<Lang, string> = { es: 'es-AR', en: 'en-US' }

type Billing = NonNullable<PricingBlock['billing']>

/** La píldora que se desliza es un layoutId: la transición la calcula
 *  framer-motion y no hay posiciones escritas a mano que se rompan al cambiar
 *  los textos. */
function BillingSwitch({
  billing,
  isYearly,
  onChange,
}: {
  billing: Billing
  isYearly: boolean
  onChange: (yearly: boolean) => void
}) {
  const pill = useId()
  return (
    <div className="flex justify-center">
      <div className="relative flex max-w-full rounded-full border border-line bg-surface p-1" role="group" aria-label={billing.label}>
        {[false, true].map((yearly) => {
          const active = isYearly === yearly
          return (
            <button
              key={String(yearly)}
              type="button"
              onClick={() => onChange(yearly)}
              aria-pressed={active}
              className={`relative z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors sm:px-5 ${
                active ? 'text-on-primary' : 'text-muted hover:text-heading'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={pill}
                  className="absolute inset-0 rounded-full bg-primary-strong"
                  transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                />
              )}
              <span className="relative">{yearly ? billing.yearly : billing.monthly}</span>
              {yearly && billing.savingLabel && (
                <span
                  className={`relative rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    active ? 'bg-background/20 text-on-primary' : 'bg-primary/10 text-primary-strong'
                  }`}
                >
                  {billing.savingLabel}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** El número: texto en el servidor, NumberFlow una vez montado. */
function Amount({ value, lang, mounted }: { value: number; lang: Lang; mounted: boolean }) {
  if (!mounted) return <span className={`tabular-nums ${PRICE_CLASS}`}>{new Intl.NumberFormat(LOCALE[lang]).format(value)}</span>
  return <NumberFlow value={value} locales={LOCALE[lang]} className={PRICE_CLASS} />
}

function priceFor(plan: PricingPlan, yearly: boolean, lang: Lang, mounted: boolean) {
  if (plan.custom) return <span className={PRICE_CLASS}>{plan.custom}</span>
  const amount = yearly ? (plan.yearly ?? plan.monthly) : plan.monthly
  if (amount === undefined) return plan.price ? <span className={PRICE_CLASS}>{plan.price}</span> : null
  return (
    <>
      {plan.currency && <span className={CURRENCY_CLASS}>{plan.currency}</span>}
      <Amount value={amount} lang={lang} mounted={mounted} />
    </>
  )
}

export function BillingPlans({
  billing,
  plans,
  lang,
  labels,
}: {
  billing: Billing
  plans: PricingPlan[]
  lang: Lang
  labels: PlanLabels
}) {
  const [isYearly, setIsYearly] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <>
      <MotionWrapper direction="none" blur delay={0.1}>
        <BillingSwitch billing={billing} isYearly={isYearly} onChange={setIsYearly} />
      </MotionWrapper>

      <div className={`mt-10 grid gap-5 ${planCols(plans.length)}`}>
        {plans.map((plan, i) => {
          // Un plan con precio fijo o a medida no cambia con el conmutador, y
          // tampoco su unidad.
          const numeric = !plan.custom && plan.monthly !== undefined
          const unit = numeric ? (isYearly ? billing.unitYearly : billing.unitMonthly) ?? plan.unit : plan.unit
          return (
            <MotionWrapper key={plan.name} direction="up" blur delay={0.18 + i * 0.18} className="h-full min-w-0">
              <PlanCard plan={plan} price={priceFor(plan, isYearly, lang, mounted)} unit={unit} labels={labels} />
            </MotionWrapper>
          )
        })}
      </div>
    </>
  )
}
