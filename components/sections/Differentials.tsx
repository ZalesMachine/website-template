// components/sections/Differentials.tsx
// Por qué vos y no cualquier otro.
//
// Va inmediatamente después del problema, y ese orden importa: el visitante
// acaba de reconocer que tiene el problema, así que la pregunta que se está
// haciendo en ese momento es "bueno, ¿y por qué vos?". Contestarla acá, antes de
// explicar cómo funciona el servicio, es lo que lo mantiene leyendo.
//
// El filtro para escribir cada diferencial: si un competidor lo puede copiar en
// una semana, no es un diferencial, es una característica. "Atención
// personalizada" y "equipo con experiencia" no son diferenciales: los dice todo
// el mundo y no significan nada. Un diferencial real suele ser una decisión
// estructural del negocio, algo que cuesta copiar porque implica organizarse
// distinto.
//
// Cada tarjeta puede llevar un número, y las que lo llevan funcionan mejor: un
// dato concreto es verificable, una adjetivación no.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import { accentClass } from '@/config/theme.config'
import type { DifferentialsContent } from '@/config/types'

export function Differentials({ content }: { content: DifferentialsContent }) {
  return (
    <Section id="differentials" aura="dots">
      <SectionHeader
        eyebrow={content.eyebrow}
        heading={content.heading}
        lede={content.lede}
        accent="secondary"
      />

      <div className="grid gap-5 md:grid-cols-2">
        {content.items.map((item, i) => {
          const a = accentClass[item.accent]
          return (
            <MotionWrapper key={item.title} delay={i * 0.08} className="h-full">
              <div className="gradient-card flex h-full min-w-0 flex-col gap-3 rounded-card p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold leading-snug text-white">{item.title}</h3>
                  {item.metric && (
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] ${a.borderSoft} ${a.text}`}
                    >
                      {item.metric}
                    </span>
                  )}
                </div>
                <p className="text-[15px] leading-relaxed text-white/65">{item.text}</p>
                <span className={`mt-auto h-0.5 w-10 rounded-full ${a.bg} opacity-70`} />
              </div>
            </MotionWrapper>
          )
        })}
      </div>
    </Section>
  )
}
