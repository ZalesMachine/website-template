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
import type { PricingBlock } from '@/config/blocks'

export function Pricing({ block }: { block: PricingBlock }) {
  const cols = block.plans.length === 1 ? 'md:grid-cols-1 md:max-w-md md:mx-auto' : block.plans.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'

  return (
    <Section id={block.id ?? 'pricing'}>
      <SectionHeader
        eyebrow={block.eyebrow}
        heading={block.heading}
        lede={block.lede}
        accent="primary"
      />

      <div className={`grid gap-5 ${cols}`}>
        {block.plans.map((plan, i) => (
          <MotionWrapper key={plan.name} delay={i * 0.09} className="h-full">
            <div
              className={`flex h-full min-w-0 flex-col gap-5 rounded-card p-6 md:p-7 ${
                plan.featured
                  ? 'gradient-card'
                  : 'border border-line bg-surface'
              }`}
            >
              <div>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                  {plan.name}
                </h3>
                <p className="mt-3 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-3xl font-semibold text-heading">{plan.price}</span>
                  {plan.unit && (
                    <span className="font-mono text-[12px] text-faint">{plan.unit}</span>
                  )}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{plan.text}</p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-body">
                    <span className="mt-0.5 shrink-0 text-primary" aria-hidden="true">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-2.5">
                <Button cta={plan.cta} variant={plan.featured ? 'solid' : 'outline'} />
                {plan.note && (
                  <p className="text-center font-mono text-[11px] text-faint">{plan.note}</p>
                )}
              </div>
            </div>
          </MotionWrapper>
        ))}
      </div>

      {block.validity && (
        <p className="mt-8 text-center font-mono text-[11px] text-faint">{block.validity}</p>
      )}
    </Section>
  )
}
