// components/sections/Pricing.tsx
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

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Section, SectionHeader } from '@/components/ui/Section'
import type { PricingContent } from '@/config/types'

export function Pricing({ content }: { content: PricingContent }) {
  const cols = content.plans.length === 1 ? 'md:grid-cols-1 md:max-w-md md:mx-auto' : content.plans.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'

  return (
    <Section id="pricing">
      <SectionHeader
        eyebrow={content.eyebrow}
        heading={content.heading}
        lede={content.lede}
        accent="primary"
      />

      <div className={`grid gap-5 ${cols}`}>
        {content.plans.map((plan, i) => (
          <MotionWrapper key={plan.name} delay={i * 0.09} className="h-full">
            <div
              className={`flex h-full min-w-0 flex-col gap-5 rounded-card p-6 md:p-7 ${
                plan.featured
                  ? 'gradient-card'
                  : 'border border-white/10 bg-white/[0.03]'
              }`}
            >
              <div>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/55">
                  {plan.name}
                </h3>
                <p className="mt-3 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-3xl font-semibold text-white">{plan.price}</span>
                  {plan.unit && (
                    <span className="font-mono text-[12px] text-white/45">{plan.unit}</span>
                  )}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{plan.text}</p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                    <span className="mt-0.5 shrink-0 text-primary" aria-hidden="true">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-2.5">
                <Button
                  href={plan.cta.href}
                  external={plan.cta.external}
                  variant={plan.featured ? 'solid' : 'outline'}
                >
                  {plan.cta.label}
                </Button>
                {plan.note && (
                  <p className="text-center font-mono text-[11px] text-white/40">{plan.note}</p>
                )}
              </div>
            </div>
          </MotionWrapper>
        ))}
      </div>

      {content.validity && (
        <p className="mt-8 text-center font-mono text-[11px] text-white/35">{content.validity}</p>
      )}
    </Section>
  )
}
