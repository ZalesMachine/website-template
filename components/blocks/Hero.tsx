// components/sections/Hero.tsx
// El hero tiene un solo trabajo: que en cinco segundos el visitante sepa qué
// hacés, para quién, y qué gana. Si necesita scrollear para entender eso, el
// hero falló.
//
// Decisiones que vienen de haberlo hecho mal antes:
//  · Un solo h1 en toda la página, y es este.
//  · El CTA va inmediatamente después de la bajada, no al final de la sección.
//    Quien ya se convenció no tiene que buscar dónde hacer click.
//  · La prueba social va debajo del CTA, no arriba: primero el argumento,
//    después el respaldo.
//  · Un CTA principal. Dos CTAs del mismo peso reparten los clicks y bajan la
//    conversión de los dos.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, Dot, Heading } from '@/components/ui/Section'
import type { HeroBlock } from '@/config/blocks'

export function Hero({ block }: { block: HeroBlock }) {
  const proof = block.proof ?? []
  const sub = Array.isArray(block.sub) ? block.sub : [block.sub]
  const roles = ['primary', 'secondary', 'tertiary'] as const

  return (
    <section id={block.id ?? 'hero'} className="aura-hero pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 xl:px-12">
        {block.eyebrow && (
          <MotionWrapper direction="none">
            <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.18em] text-faint">
              {block.eyebrow}
            </p>
          </MotionWrapper>
        )}

        <MotionWrapper direction="up" delay={0.05}>
          <Heading as="h1" content={block.heading} />
        </MotionWrapper>

        <MotionWrapper direction="up" delay={0.12}>
          {sub.map((p) => (
            <p key={p} className="mx-auto mt-5 max-w-2xl text-center text-base text-muted md:text-lg">
              {p}
            </p>
          ))}
        </MotionWrapper>

        <MotionWrapper direction="up" delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button cta={block.cta} />
            {block.ctaSecondary && (
              <Button cta={block.ctaSecondary} variant="outline" />
            )}
          </div>
        </MotionWrapper>

        {proof.length > 0 && (
          <MotionWrapper direction="none" delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {proof.map((stat, i) => (
                <span
                  key={stat.label}
                  className="inline-flex items-center gap-2 font-mono text-sm text-body"
                >
                  <Dot accent={roles[i % roles.length]} />
                  <strong className="font-semibold text-heading">{stat.value}</strong> {stat.label}
                </span>
              ))}
            </div>
          </MotionWrapper>
        )}
      </div>
    </section>
  )
}
