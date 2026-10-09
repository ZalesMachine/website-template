// components/blocks/Offices.tsx
// Las oficinas, con el mapa al costado.
//
// Cuando la cercanía es parte de lo que se compra, saber que hay una oficina a
// treinta cuadras y no a mil kilómetros decide. Por eso el mapa y la lista van
// en UNA tarjeta y no en dos columnas sueltas: separados, el mapa se leía como
// una figura pegada al costado en vez de como el resumen de la lista.
//
// El mapa es una imagen estática y no un iframe de Google Maps (las razones
// están en config/blocks/offices.ts). El halo que respira detrás le da vida
// sin cargar nada de terceros.
//
// La casa central va primera y marcada distinto: doce ciudades listadas iguales
// son doce datos sin jerarquía, y el visitante no sabe a cuál llamar.
//
// `min-w-0` en cada item: una dirección sin espacios define el ancho mínimo de
// toda la grilla y la infla en mobile.

import Image from 'next/image'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { Office, OfficesBlock } from '@/config/blocks/offices'
import type { Lang } from '@/config/types'

function OfficeBody({ office, mainLabel }: { office: Office; mainLabel?: string }) {
  return (
    <>
      <Icon
        name="map-pin"
        size={16}
        className={`mt-0.5 shrink-0 ${office.main ? 'text-primary-strong' : 'text-tertiary'}`}
      />
      <span className="min-w-0">
        <span className="block truncate text-[14px] font-semibold text-heading">{office.city}</span>
        {office.address && (
          <span className="mt-0.5 block break-words text-[12.5px] leading-snug text-muted">{office.address}</span>
        )}
        {office.main && mainLabel && (
          <span className="mt-1.5 inline-block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-primary-strong">
            {mainLabel}
          </span>
        )}
      </span>
    </>
  )
}

export function Offices({ block }: { block: OfficesBlock; lang: Lang }) {
  // La casa central primero: es la que hay que llamar si no sabés a quién.
  // El sort es estable, así que el resto respeta el orden del config.
  const items = [...block.items].sort((a, b) => Number(!!b.main) - Number(!!a.main))
  const listCols = block.map ? 'grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'

  return (
    <Section id={block.id ?? 'offices'} aura="none">
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="tertiary" />

      <div
        className={`grid items-center gap-8 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6 md:p-9 lg:gap-12 ${
          block.map ? 'lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]' : ''
        }`}
      >
        {block.map && (
          <MotionWrapper direction="none" className="min-w-0">
            <div className="halo-breathe">
              <Image
                src={block.map.src}
                alt={block.map.alt}
                width={block.map.width ?? 260}
                height={block.map.height ?? 555}
                unoptimized
                className="mx-auto h-auto w-full max-w-[190px] lg:max-w-[240px]"
              />
            </div>
          </MotionWrapper>
        )}

        <MotionWrapper direction="left" className="min-w-0">
          <ul className={`grid gap-3 ${listCols}`}>
            {items.map((office) => {
              const box = `flex h-full min-w-0 items-start gap-2.5 rounded-lg border p-3.5 transition-colors ${
                office.main ? 'border-primary/40 bg-primary/[0.07]' : 'border-line bg-background hover:border-line-strong'
              }`
              return (
                <li key={`${office.city}-${office.address ?? ''}`} className="min-w-0">
                  {office.href ? (
                    <a href={office.href} target="_blank" rel="noopener noreferrer" className={box}>
                      <OfficeBody office={office} mainLabel={block.mainLabel} />
                    </a>
                  ) : (
                    <div className={box}>
                      <OfficeBody office={office} mainLabel={block.mainLabel} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          {block.note && (
            <p className="mt-7 border-t border-line pt-5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">
              {block.note}
            </p>
          )}
        </MotionWrapper>
      </div>
    </Section>
  )
}
