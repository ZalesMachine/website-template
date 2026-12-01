// components/blocks/Channels.tsx
// Por dónde contactarnos y qué pasa después.
//
// La regla de este bloque es una sola: quien llega acá tiene un problema y
// quiere resolverlo YA. Por eso los canales van arriba, grandes y tocables,
// antes de cualquier explicación. Todo lo que se ponga antes de un teléfono es
// fricción sobre alguien que ya está teniendo un mal día.
//
// Los `featured` se muestran al doble de tamaño. Cuando todos los canales se
// veían iguales, el formulario formal (el que deja registro) competía con
// "mandanos un mail", y ganaba el mail.
//
// Los pasos van después: no son lo que la persona vino a buscar, pero ver el
// proceso baja la ansiedad de quien está decidiendo si escribir.
//
// Portado de la página de siniestros de un sitio de seguros.

import { ArrowRight } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader, externalProps } from '@/components/ui/Section'
import type { Channel, ChannelsBlock } from '@/config/blocks/channels'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'

const isExternal = (c: Channel) => c.external ?? c.href.startsWith('http')

function Featured({ channel, delay }: { channel: Channel; delay: number }) {
  const a = accentClass[channel.accent]

  return (
    <li className="min-w-0">
      <MotionWrapper direction="up" delay={delay} className="h-full">
        <a
          href={channel.href}
          {...externalProps(isExternal(channel))}
          className={`group flex h-full items-start gap-5 rounded-card border-2 p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover md:p-7 ${a.borderSoft} ${a.bgSoft}`}
        >
          {/* Suelto y grande, sin placa de fondo: la tarjeta ya es la placa. */}
          <Icon
            name={channel.icon}
            size={34}
            className={`mt-0.5 shrink-0 transition-transform duration-200 group-hover:scale-105 ${a.text}`}
          />
          <span className="min-w-0 flex-1">
            <span className={`block font-mono text-[12px] font-semibold uppercase tracking-[0.12em] ${a.text}`}>
              {channel.label}
            </span>
            {channel.note && <span className="mt-1.5 block text-[14px] leading-snug text-muted">{channel.note}</span>}
            <span className="mt-3 flex min-w-0 items-center gap-1.5 text-[15px] font-semibold text-heading">
              <span className="min-w-0 [overflow-wrap:anywhere]">{channel.value}</span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </span>
          </span>
        </a>
      </MotionWrapper>
    </li>
  )
}

function Compact({ channel, delay }: { channel: Channel; delay: number }) {
  const a = accentClass[channel.accent]

  return (
    <li className="min-w-0">
      <MotionWrapper direction="up" delay={delay} className="h-full">
        <a
          href={channel.href}
          {...externalProps(isExternal(channel))}
          className="flex h-full min-h-[68px] items-center gap-4 rounded-card border border-line bg-surface px-5 py-3 transition-colors hover:border-line-strong"
        >
          <Icon name={channel.icon} size={22} className={`shrink-0 ${a.text}`} />
          <span className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-faint">{channel.label}</span>
            <span className="mt-0.5 block truncate text-[15px] font-medium text-body">{channel.value}</span>
          </span>
        </a>
      </MotionWrapper>
    </li>
  )
}

/** Título chico de una sub-parte del bloque. */
function Label({ children }: { children: string }) {
  return (
    <p className="mb-5 text-center font-mono text-[11.5px] uppercase tracking-[0.14em] text-faint">{children}</p>
  )
}

export function Channels({ block }: { block: ChannelsBlock; lang: Lang }) {
  const featured = block.channels.filter((c) => c.featured)
  const compact = block.channels.filter((c) => !c.featured)

  return (
    <Section id={block.id ?? 'channels'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} />

      {featured.length > 0 && (
        <ul className={`mx-auto grid gap-4 ${featured.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'}`}>
          {featured.map((channel, i) => (
            <Featured key={channel.label} channel={channel} delay={i * 0.05} />
          ))}
        </ul>
      )}

      {compact.length > 0 && (
        <div className={featured.length > 0 ? 'mt-10' : ''}>
          {featured.length > 0 && block.compactLabel && <Label>{block.compactLabel}</Label>}
          <ul className={`mx-auto grid max-w-3xl gap-3 sm:grid-cols-2 ${compact.length >= 3 ? 'lg:max-w-5xl lg:grid-cols-3' : ''}`}>
            {compact.map((channel, i) => (
              <Compact key={channel.label} channel={channel} delay={i * 0.05} />
            ))}
          </ul>
        </div>
      )}

      {block.steps && block.steps.length > 0 && (
        <div className="mt-14 border-t border-line pt-10">
          {block.stepsLabel && <Label>{block.stepsLabel}</Label>}
          {/* Numerados: es un proceso, y verlo como proceso es lo que baja la
              ansiedad. Cuatro columnas solo con cuatro pasos; con tres o cinco
              la grilla de cuatro dejaba uno colgado. */}
          <ol
            className={`grid gap-5 sm:grid-cols-2 ${block.steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
          >
            {block.steps.map((step, i) => (
              <li key={step.title} className="min-w-0">
                <MotionWrapper direction="up" delay={(i % 4) * 0.05} className="h-full">
                  <div className="flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-card">
                    <div className="flex items-baseline justify-between gap-3">
                      <Icon name={step.icon} size={26} className="text-primary-strong" />
                      {/* El número es decorativo para el lector de pantalla:
                          el orden ya lo da la lista ordenada. */}
                      <span aria-hidden="true" className="font-mono text-[24px] font-semibold leading-none text-faint">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-[15px] font-semibold text-heading">{step.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{step.text}</p>
                  </div>
                </MotionWrapper>
              </li>
            ))}
          </ol>
        </div>
      )}

      {block.note && <p className="mt-8 text-center text-[12.5px] text-faint">{block.note}</p>}
    </Section>
  )
}
