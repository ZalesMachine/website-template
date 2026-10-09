// components/blocks/Clients.tsx
// Muro de logos de empresas que ya pagan.
//
// DISTINTO DE Logos, y la diferencia importa: aquello puede ser integraciones
// disponibles ("¿está el canal donde vendo?") o compañías con las que se opera
// ("¿quién me respalda?"); esto son EMPRESAS CLIENTES ("¿quién más confía en
// esto?"). Son preguntas distintas en momentos distintos de la lectura, y
// mezclarlas hace que ninguna se responda.
//
// Va después de explicar qué se vende: recién ahí un logo conocido significa
// algo. Puesto antes, es un logo grande sin contexto.
//
// Seis columnas en desktop, dos en mobile: con un múltiplo de seis las filas
// cierran en los tres anchos (2, 3 y 6). La entrada es `.rise`, en CSS puro,
// escalonada por logo: no hace falta framer-motion para veinte cajas.

import { LogoMark } from '@/components/ui/LogoMark'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { ClientsBlock } from '@/config/blocks/clients'
import type { Lang } from '@/config/types'

export function Clients({ block }: { block: ClientsBlock; lang: Lang }) {
  return (
    <Section id={block.id ?? 'clients'} aura="none">
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="tertiary" />

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {block.logos.map((logo, i) => (
          <li key={logo.name} className="min-w-0">
            <div
              className="rise group/logo flex h-24 items-center justify-center rounded-card border border-line bg-surface px-4 transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-card"
              style={{ ['--rise-delay' as string]: `${i * 45}ms` }}
            >
              <LogoMark logo={logo} imgClassName="max-h-12 w-auto max-w-full" textClassName="text-[13px]" />
            </div>
          </li>
        ))}
      </ul>

      {block.note && (
        <MotionWrapper direction="none">
          <p className="mt-8 text-center font-mono text-[12px] text-faint">{block.note}</p>
        </MotionWrapper>
      )}
    </Section>
  )
}
