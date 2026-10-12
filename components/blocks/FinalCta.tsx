// components/sections/FinalCta.tsx
// El cierre.
//
// Existe porque quien llegó hasta acá leyó todo y está decidiendo. Dejarlo sin
// una acción a mano en ese momento es perder al visitante mejor calificado de
// toda la página.
//
// Lo que funciona en el cierre es bajar el compromiso, no subir la presión. "Pedí
// una demo de 15 minutos" convierte más que "Contratá ahora", porque el
// visitante todavía está evaluando y un paso chico es más fácil de aceptar que
// una decisión. Si el primer paso es gratis o sin compromiso, decirlo acá.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { FluidParticles } from '@/components/ui/FluidParticles'
import { MouseGlow } from '@/components/ui/MouseGlow'
import { ServicesOrbit } from '@/components/ui/ServicesOrbit'
import { Button, CONTAINER, Heading } from '@/components/ui/Section'
import { site } from '@/config/site.config'
import type { FinalCtaBlock } from '@/config/blocks'

export function FinalCta({ block }: { block: FinalCtaBlock }) {
  if (block.orbit?.length) return <OrbitCta block={block} />
  return (
    <section id={block.id ?? 'contacto'} className="aura-section py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 xl:px-12">
        <MotionWrapper direction="up">
          <Heading content={block.heading} />
          {block.sub && (
            <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted md:text-lg">
              {block.sub}
            </p>
          )}
          <div className="mt-8 flex justify-center">
            <Button cta={block.cta} />
          </div>
          {block.note && (
            <p className="mt-5 text-center font-mono text-[11px] text-faint">{block.note}</p>
          )}
        </MotionWrapper>
      </div>
    </section>
  )
}

/** Variante con las soluciones en órbita: tarjeta de dos columnas. */
function OrbitCta({ block }: { block: FinalCtaBlock }) {
  return (
    <section id={block.id ?? 'contacto'} className="py-16 md:py-24">
      <div className={CONTAINER}>
        <MotionWrapper direction="up">
          <MouseGlow className="isolate rounded-[1.75rem] border border-line bg-surface">
            <FluidParticles className="rounded-[1.75rem]" density={1 / 2600} brightness={0.35}>
              <div className="flex flex-col items-center gap-10 p-8 md:flex-row md:justify-between md:gap-12 md:p-12">
                <div className="min-w-0 max-w-xl text-center md:text-left">
                  <Heading content={block.heading} align="left" className="!text-center md:!text-left" />
                  {block.sub && <p className="mt-4 text-base text-muted md:text-lg">{block.sub}</p>}
                  <div className="mt-8 flex justify-center md:justify-start">
                    <Button cta={block.cta} />
                  </div>
                  {block.note && <p className="mt-4 font-mono text-[11px] text-faint">{block.note}</p>}
                </div>
                <ServicesOrbit items={block.orbit ?? []} mark={site.brand.mark ?? site.brand.logo} brand={site.brand.name} />
              </div>
            </FluidParticles>
          </MouseGlow>
        </MotionWrapper>
      </div>
    </section>
  )
}
