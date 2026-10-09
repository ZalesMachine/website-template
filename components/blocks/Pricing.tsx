// components/blocks/Pricing.tsx
// Precios visibles.
//
// La discusión de si publicar precios aparece en todos los proyectos, así que
// dejo el argumento acá: publicarlos filtra. El visitante que no puede pagarlo
// se va antes de ocupar una reunión, y el que sí puede llega a la call sabiendo
// el número, así que la conversación empieza en el valor y no en el precio.
// Esconder el precio para "poder negociar" suena razonable y en la práctica
// llena la agenda de reuniones que no cierran.
//
// Si el precio es realmente variable, va un rango o un "desde". Un "consultar"
// es lo único que conviene evitar: comunica que el precio depende de quién
// pregunta, y eso genera desconfianza.
//
// La nota de vigencia importa más de lo que parece: los precios envejecen, y un
// precio viejo sin fecha es una promesa que no vas a poder cumplir.
//
// Server component. Con `billing` (conmutador mensual / anual) los planes
// pasan a BillingPlans, la única hoja de cliente; sin él, todo es HTML quieto.
// Los dos caminos dibujan la misma tarjeta (PlanCard).

import { BillingPlans } from '@/components/ui/BillingPlans'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { CURRENCY_CLASS, PRICE_CLASS, PlanCard, planCols } from '@/components/ui/PlanCard'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { PricingBlock, PricingPlan } from '@/config/blocks/pricing'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

const LOCALE: Record<Lang, string> = { es: 'es-AR', en: 'en-US' }

/** El precio sin conmutador: el texto a medida, el fijo o el mensual. */
function staticPrice(plan: PricingPlan, lang: Lang) {
  if (plan.custom) return <span className={PRICE_CLASS}>{plan.custom}</span>
  if (plan.price) return <span className={PRICE_CLASS}>{plan.price}</span>
  if (plan.monthly === undefined) return null
  return (
    <>
      {plan.currency && <span className={CURRENCY_CLASS}>{plan.currency}</span>}
      <span className={`tabular-nums ${PRICE_CLASS}`}>{new Intl.NumberFormat(LOCALE[lang]).format(plan.monthly)}</span>
    </>
  )
}

export function Pricing({ block, lang }: { block: PricingBlock; lang: Lang }) {
  const t = ui(lang)
  const labels = { popular: t.popular, placeholder: t.placeholder }

  return (
    <Section id={block.id ?? 'pricing'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" blur />

      {block.billing ? (
        <BillingPlans billing={block.billing} plans={block.plans} lang={lang} labels={labels} />
      ) : (
        <div className={`grid gap-5 ${planCols(block.plans.length)}`}>
          {block.plans.map((plan, i) => (
            // Revelado con desenfoque y escalonado: los planes entran de a uno,
            // y el ojo los recorre en el orden en que aparecen.
            <MotionWrapper key={plan.name} direction="up" blur delay={0.1 + i * 0.15} className="h-full min-w-0">
              <PlanCard plan={plan} price={staticPrice(plan, lang)} unit={plan.unit} labels={labels} />
            </MotionWrapper>
          ))}
        </div>
      )}

      {block.validity && <p className="mt-8 text-center font-mono text-[11px] text-faint">{block.validity}</p>}
    </Section>
  )
}
