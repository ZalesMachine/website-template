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
import type { HeroContent } from '@/config/types'

export function Hero({ content }: { content: HeroContent }) {
  const proof = content.proof?.split(' · ').filter(Boolean) ?? []
  const roles = ['primary', 'secondary', 'tertiary'] as const

  return (
    <section id="hero" className="aura-hero pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 xl:px-12">
        {content.eyebrow && (
          <MotionWrapper direction="none">
            <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/45">
              {content.eyebrow}
            </p>
          </MotionWrapper>
        )}

        <MotionWrapper direction="up" delay={0.05}>
          <Heading as="h1" content={content.heading} />
        </MotionWrapper>

        <MotionWrapper direction="up" delay={0.12}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base text-white/65 md:text-lg">
            {content.sub}
          </p>
        </MotionWrapper>

        <MotionWrapper direction="up" delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={content.cta.href} external={content.cta.external}>
              {content.cta.label}
            </Button>
            {content.ctaSecondary && (
              <Button
                href={content.ctaSecondary.href}
                external={content.ctaSecondary.external}
                variant="outline"
              >
                {content.ctaSecondary.label}
              </Button>
            )}
          </div>
        </MotionWrapper>

        {proof.length > 0 && (
          <MotionWrapper direction="none" delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {proof.map((stat, i) => (
                <span
                  key={stat}
                  className="inline-flex items-center gap-2 font-mono text-sm text-white/70"
                >
                  <Dot accent={roles[i % roles.length]} />
                  {stat}
                </span>
              ))}
            </div>
          </MotionWrapper>
        )}
      </div>
    </section>
  )
}
