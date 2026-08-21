// components/sections/Solution.tsx
// Cómo funciona, en capas que confluyen en un resultado.
//
// Tres capas y no cinco: tres es lo que una persona retiene después de leer una
// vez. Con cinco no recuerda ninguna, y el objetivo de esta sección es
// justamente que se pueda repetir en la reunión interna donde deciden.
//
// Los haces animados que bajan de cada capa al resultado no son decoración:
// comunican que las capas alimentan una salida común, que es la idea que la
// sección tiene que dejar. Sin ellos son tres tarjetas sueltas.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import { accentClass } from '@/config/theme.config'
import type { SolutionContent } from '@/config/types'

export function Solution({ content }: { content: SolutionContent }) {
  return (
    <Section id="solution">
      <SectionHeader
        eyebrow={content.eyebrow}
        heading={content.heading}
        lede={content.lede}
        accent="tertiary"
      />

      <div className="grid gap-5 md:grid-cols-3">
        {content.layers.map((layer, i) => {
          const a = accentClass[layer.accent]
          return (
            <MotionWrapper key={layer.name} delay={i * 0.1} className="h-full">
              <div className="flex h-full min-w-0 flex-col">
                <div className="gradient-card flex flex-1 flex-col gap-3 rounded-card p-6">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${a.dot}`} />
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] ${a.text}`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{layer.name}</h3>
                  <p className="text-[15px] leading-relaxed text-white/65">{layer.text}</p>
                </div>

                {/* El haz que conecta la capa con el resultado de abajo. */}
                {content.outcome && (
                  <div className="flex justify-center">
                    <span className={`beam-v h-10 ${a.text}`} aria-hidden="true" />
                  </div>
                )}
              </div>
            </MotionWrapper>
          )
        })}
      </div>

      {content.outcome && (
        <MotionWrapper direction="up" delay={0.3}>
          <div className="mx-auto max-w-2xl">
            <div className="gradient-card rounded-card px-6 py-5 text-center">
              <p className="font-mono text-[13px] leading-relaxed text-white/85 md:text-sm">
                {content.outcome}
              </p>
            </div>
          </div>
        </MotionWrapper>
      )}
    </Section>
  )
}
