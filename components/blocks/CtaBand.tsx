// components/blocks/CtaBand.tsx
// Franja de CTA para intercalar entre secciones.
//
// Va con copy distinto en cada posición y no con un texto genérico repetido: la
// página ya tiene el CTA del hero, los de pricing y el fijo del teléfono, así
// que una franja que dijera lo mismo dos veces se leería como relleno. Cada una
// retoma lo que el lector acaba de terminar de leer, que es el momento en que
// la acción tiene más sentido.
//
// Los logos van chicos y sin separador arriba: la franja es un remate, no una
// sección, y no puede crecer más que una línea de prueba.
//
// Server component.

import Image from 'next/image'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Button, CONTAINER } from '@/components/ui/Section'
import type { CtaBandBlock } from '@/config/blocks/cta-band'
import type { Lang } from '@/config/types'

export function CtaBand({ block }: { block: CtaBandBlock; lang: Lang }) {
  return (
    <section id={block.id ?? 'cta-band'} className={block.glow ? 'py-14 md:py-20' : 'py-8 md:py-10'}>
      <div className={CONTAINER}>
        <MotionWrapper direction="up">
          <div className={`${block.glow ? 'glow-backdrop' : 'gradient-card'} rounded-card p-6 ${block.glow ? 'md:p-8' : 'md:p-7'}`}>
            <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
              <p className={`max-w-2xl text-base font-medium leading-snug md:text-lg ${block.glow ? 'text-on-primary' : 'text-heading'}`}>{block.text}</p>
              <Button cta={block.cta} className="group flex-none">
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Button>
            </div>

            {block.logos && block.logos.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                {block.logos.map((l) =>
                  l.src ? (
                    <Image
                      key={l.name}
                      src={l.src}
                      alt={l.name}
                      width={80}
                      height={20}
                      unoptimized
                      className="h-4 w-auto object-contain opacity-55"
                    />
                  ) : (
                    // Sin archivo, el nombre en texto: mejor que un logo
                    // pixelado o inventado.
                    <span key={l.name} className="font-display text-sm font-semibold text-faint">
                      {l.name}
                    </span>
                  ),
                )}
              </div>
            )}
          </div>
        </MotionWrapper>
      </div>
    </section>
  )
}
