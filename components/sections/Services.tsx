// components/sections/Services.tsx
// Qué se vende, en unidades comprables.
//
// Diferencia con Solution, que a veces se confunden: Solution explica CÓMO
// funciona lo que hacés, Services explica QUÉ le estás vendiendo. Un visitante
// puede entender el método y seguir sin saber qué está comprando exactamente, y
// eso frena la decisión.
//
// Los bullets van cortos, tres o cuatro por servicio. Una lista de diez deja de
// leerse y la información que importaba se pierde entre relleno.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Dot, Section, SectionHeader } from '@/components/ui/Section'
import { accentClass } from '@/config/theme.config'
import type { ServicesContent } from '@/config/types'

export function Services({ content }: { content: ServicesContent }) {
  return (
    <Section id="services" aura="none">
      <SectionHeader
        eyebrow={content.eyebrow}
        heading={content.heading}
        lede={content.lede}
        accent="primary"
      />

      <div className="grid gap-5 md:grid-cols-3">
        {content.items.map((item, i) => {
          const a = accentClass[item.accent]
          return (
            <MotionWrapper key={item.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full min-w-0 flex-col gap-4 rounded-card border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20">
                <span className={`h-1 w-8 rounded-full ${a.bg}`} />
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-white/65">{item.text}</p>

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="mt-auto flex flex-col gap-2 pt-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-white/70">
                        <span className="mt-[7px]">
                          <Dot accent={item.accent} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </MotionWrapper>
          )
        })}
      </div>
    </Section>
  )
}
