// components/sections/Logos.tsx
// Logos de clientes, apenas debajo del hero.
//
// Va acá y no más abajo porque es la respuesta más rápida a la pregunta que se
// hace todo visitante nuevo: "¿esto es serio?". Un logo reconocible responde eso
// en menos tiempo que tres párrafos.
//
// Si el cliente no tiene logos que pueda mostrar, esta sección se saca de
// `sections` en el config. Es mucho peor rellenarla con logos irrelevantes o con
// "logo placeholder": destruye exactamente la credibilidad que venía a construir.
//
// En mobile el carrusel se puede arrastrar además de animarse: en una pantalla
// angosta, esperar a que un logo pase es fricción.

import Image from 'next/image'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import type { LogosBlock } from '@/config/blocks'

export function Logos({ block }: { block: LogosBlock }) {
  const { logos } = block
  // Se duplica la lista para que el loop del carrusel no muestre un hueco.
  const track = [...logos, ...logos]

  return (
    <section id={block.id ?? 'logos'} className="border-y border-line py-10 md:py-14">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 xl:px-12">
        <MotionWrapper direction="none">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              {block.heading}
            </p>
            {block.stat && (
              <span className="font-mono text-[11px] text-primary">{block.stat}</span>
            )}
          </div>
        </MotionWrapper>

        <div className="marquee overflow-hidden md:overflow-hidden [&]:overflow-x-auto md:[&]:overflow-x-hidden">
          <div className="marquee-track flex w-max items-center gap-12">
            {track.map((logo, i) =>
              logo.src ? (
              <Image
                key={`${logo.src}-${i}`}
                src={logo.src}
                // El clon es decorativo: sin alt, para que un lector de pantalla
                // no lea la lista de clientes dos veces.
                alt={i < logos.length ? logo.name : ''}
                aria-hidden={i >= logos.length}
                width={132}
                height={38}
                unoptimized
                className="h-8 w-auto shrink-0 opacity-55 transition-opacity hover:opacity-100"
              />
              ) : (
                <span
                  key={`${logo.name}-${i}`}
                  aria-hidden={i >= logos.length}
                  className="shrink-0 font-display text-lg font-semibold text-faint"
                >
                  {logo.name}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
