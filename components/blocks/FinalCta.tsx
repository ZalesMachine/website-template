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
import { Button, Heading } from '@/components/ui/Section'
import type { FinalCtaBlock } from '@/config/blocks'

export function FinalCta({ block }: { block: FinalCtaBlock }) {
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
