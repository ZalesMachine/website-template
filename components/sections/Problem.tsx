// components/sections/Problem.tsx
// Los dolores del cliente, antes de hablar de la solución.
//
// Por qué el problema va antes que la solución: alguien que no siente el
// problema no puede valorar la solución. Esta sección existe para que el
// visitante piense "esto me pasa a mí", y ese reconocimiento es lo que lo deja
// receptivo a lo que sigue.
//
// La regla que hace o rompe esta sección: los dolores tienen que estar en las
// palabras del cliente, sacadas de calls, mails o reviews reales. Un dolor
// escrito por el equipo de marketing suena a marketing y el visitante no se
// reconoce. Si hace falta, ver la transcripción de una call de ventas y copiar
// las frases textuales.
//
// Los LED rojos son el único lugar del sistema donde aparece el rojo. Si el rojo
// se usa también de adorno en otra sección, deja de significar "esto está mal".

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { ProblemContent } from '@/config/types'

export function Problem({ content }: { content: ProblemContent }) {
  return (
    <Section id="problem">
      <SectionHeader
        eyebrow={content.eyebrow}
        heading={content.heading}
        lede={content.lede}
        accent="primary"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((item, i) => (
          <MotionWrapper key={item.label} delay={i * 0.06} className="h-full">
            <div className="flex h-full min-w-0 flex-col gap-2.5 rounded-card border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-danger shadow-[0_0_8px_rgba(248,113,113,0.7)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-danger/90">
                  {item.label}
                </span>
              </div>
              <p className="text-[15px] leading-relaxed text-white/70">{item.text}</p>
            </div>
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
