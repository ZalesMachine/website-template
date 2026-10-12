// components/blocks/Hero.tsx
// El hero tiene un solo trabajo: que en cinco segundos el visitante sepa qué
// hacés, para quién, y qué gana. Si necesita scrollear para entender eso, el
// hero falló.
//
// Decisiones que vienen de haberlo hecho mal antes:
//  · Un solo h1 en toda la página, y es este.
//  · El CTA va inmediatamente después de la bajada, no al final de la sección.
//    Quien ya se convenció no tiene que buscar dónde hacer click.
//  · Debajo del botón va lo que quita fricción (`note`), no más argumentos.
//  · La prueba va debajo del CTA, no arriba: primero el argumento, después el
//    respaldo.
//  · Un CTA principal. Dos CTAs del mismo peso reparten los clicks y bajan la
//    conversión de los dos.
//  · El id es 'hero' por defecto y no conviene cambiarlo: la barra fija de
//    mobile (MobileCta) se esconde mientras #hero está a la vista.
//
// Server component. Lo interactivo (la malla, el h1 escalonado, los contadores)
// son hojas de cliente: el texto llega entero en el HTML inicial.

import Image from 'next/image'
import { CountUp } from '@/components/ui/CountUp'
import { DottedTrail } from '@/components/ui/DottedTrail'
import { KineticGrid } from '@/components/ui/KineticGrid'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { PLACEHOLDER_DIM, PlaceholderMark } from '@/components/ui/PlaceholderMark'
import { Button, CONTAINER, Chip, Heading } from '@/components/ui/Section'
import { site } from '@/config/site.config'
import { ServicesOrbit } from '@/components/ui/ServicesOrbit'
import { StaggerHeading } from '@/components/ui/StaggerHeading'
import type { HeroBlock } from '@/config/blocks/hero'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

const ROLES = ['primary', 'secondary', 'tertiary'] as const

/** Columnas de la franja de números según cuántos hay: nunca uno huérfano. */
const PROOF_COLS: Record<number, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

export function Hero({ block, lang }: { block: HeroBlock; lang: Lang }) {
  const t = ui(lang)
  const proof = block.proof ?? []
  const sub = Array.isArray(block.sub) ? block.sub : [block.sub]
  const background = block.background ?? 'aura'
  // Con órbita, el hero va en dos columnas en desktop: texto a la izquierda y
  // la órbita de soluciones a la derecha. En mobile la órbita no se muestra:
  // empuja el CTA debajo del pliegue.
  const split = Boolean(block.orbit?.length)
  const left = split ? 'md:text-left' : ''

  const section = (
    <section
      id={block.id ?? 'hero'}
      className={`relative pt-28 pb-14 md:pt-36 md:pb-20 ${background === 'aura' ? 'aura-hero' : ''}`}
    >
      {(background === 'kinetic' || background === 'trail') && (
        // Claro en el medio de la malla. Las líneas cruzaban por detrás del
        // titular y competían con las letras, y el borde de los chips se
        // confundía con el de una celda. Este disco del color del fondo apaga
        // la malla donde está el texto y la deja entera a los costados, que es
        // donde aporta. Queda arriba del canvas (-z-10) y abajo del contenido.
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-[5]"
          style={{
            background: 'radial-gradient(58% 52% at 50% 44%, var(--bg) 0%, var(--bg) 42%, transparent 78%)',
          }}
        />
      )}

      <div className={`relative ${CONTAINER}`}>
        <div className={split ? 'grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-16' : ''}>
        <div className="min-w-0">
        {block.eyebrow && (
          // Cápsula y no texto suelto: sobre la malla o el aura, un renglón
          // gris arriba del h1 se pierde contra el fondo.
          <MotionWrapper direction="none">
            <div className={`mb-6 flex justify-center ${split ? 'md:justify-start' : ''}`}>
              <Chip accent="primary">{block.eyebrow}</Chip>
            </div>
          </MotionWrapper>
        )}

        {block.stagger ? (
          <StaggerHeading content={block.heading} className={split ? 'md:!mx-0 md:!text-left' : ''} />
        ) : (
          <MotionWrapper direction="up" delay={0.05}>
            <Heading as="h1" content={block.heading} className={split ? 'md:!mx-0 md:!text-left' : ''} />
          </MotionWrapper>
        )}

        <MotionWrapper direction="up" delay={block.stagger ? 0.35 : 0.12}>
          <div className={`mx-auto mt-5 max-w-2xl ${split ? 'md:mx-0' : ''}`}>
            {sub.map((p) => (
              <p key={p} className={`mt-3 text-center text-base leading-relaxed text-muted first:mt-0 md:text-lg ${left}`}>
                {p}
              </p>
            ))}
          </div>
        </MotionWrapper>

        <MotionWrapper direction="up" delay={block.stagger ? 0.45 : 0.2}>
          <div className={`mt-8 flex flex-col items-center gap-3 ${split ? 'md:items-start' : ''}`}>
            <div className={`flex flex-wrap items-center justify-center gap-3 ${split ? 'md:justify-start' : ''}`}>
              <Button cta={block.cta} />
              {block.ctaSecondary && <Button cta={block.ctaSecondary} variant="outline" />}
            </div>
            {block.note && <p className={`text-center text-[13px] text-faint ${left}`}>{block.note}</p>}
          </div>
        </MotionWrapper>
        </div>
        {split && (
          <MotionWrapper direction="none" delay={0.4} className="hidden md:block">
            <div className="scale-110 lg:scale-125">
              <ServicesOrbit items={block.orbit ?? []} mark={site.brand.mark ?? site.brand.logo} brand={site.brand.name} />
            </div>
          </MotionWrapper>
        )}
        </div>

        {proof.length > 0 && (
          <MotionWrapper direction="none" delay={0.3}>
            {/* dl con la etiqueta en dt y el número en dd: un lector de
                pantalla lee "plantas industriales, +40" como un par y no como
                dos textos sueltos. El orden visual (número arriba) lo da CSS. */}
            <dl
              className={`mx-auto mt-12 grid max-w-3xl grid-cols-1 divide-y divide-line border-y border-line sm:divide-x sm:divide-y-0 ${split ? 'md:mx-0' : ''} ${
                PROOF_COLS[proof.length] ?? 'sm:grid-cols-3'
              }`}
            >
              {proof.map((stat, i) => (
                <div key={stat.label} className="flex min-w-0 flex-col items-center px-4 py-5 text-center">
                  <dt className="order-2 mt-1 text-[13px] leading-snug text-muted">{stat.label}</dt>
                  <dd className="order-1 flex flex-col items-center">
                    <CountUp
                      value={stat.value}
                      lang={lang}
                      className={`block font-display text-2xl font-semibold md:text-3xl ${
                        accentClass[ROLES[i % 3]].text
                      } ${stat.placeholder ? PLACEHOLDER_DIM : ''}`}
                    />
                    {stat.placeholder && <PlaceholderMark label={t.placeholder} className="mt-2" />}
                  </dd>
                </div>
              ))}
            </dl>
          </MotionWrapper>
        )}

        {block.channels && block.channels.logos.length > 0 && (
          <div className="mt-14">
            {block.channels.heading && (
              <p className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {block.channels.heading}
              </p>
            )}
            {/* 2 / 4 / 8 por fila: siempre par, así no queda un logo huérfano.
                La entrada escalonada es CSS (.rise) y no framer-motion: son
                ocho elementos arriba del pliegue y no necesitan observar el
                scroll. */}
            <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
              {block.channels.logos.map((logo, i) => (
                <li key={logo.name} className="min-w-0">
                  <div
                    className="rise flex h-[62px] items-center justify-center rounded-xl border border-line bg-surface px-3 transition-shadow hover:shadow-card"
                    style={{ ['--rise-delay' as string]: `${300 + i * 50}ms` }}
                  >
                    {logo.src ? (
                      <Image
                        src={logo.src}
                        alt={logo.name}
                        width={120}
                        height={62}
                        unoptimized
                        className="max-h-9 w-auto max-w-full object-contain"
                      />
                    ) : (
                      <span className="truncate text-[12px] font-semibold text-body">{logo.name}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {block.media && (
          <MotionWrapper direction="up" delay={0.35}>
            <figure className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-card border border-line bg-surface shadow-card">
              {/* priority: si la imagen entra en el primer pantallazo es la
                  candidata a LCP, y cargarla perezosa la demora a propósito. */}
              <Image
                src={block.media.src}
                alt={block.media.alt}
                width={block.media.width ?? 1600}
                height={block.media.height ?? 900}
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="h-auto w-full"
              />
            </figure>
          </MotionWrapper>
        )}
      </div>
    </section>
  )

  // La malla envuelve al hero y no a la página: reacciona donde el visitante
  // está mirando y no sigue dibujando mientras lee el resto.
  if (background === 'kinetic') return <KineticGrid className="aura-hero">{section}</KineticGrid>
  if (background === 'trail') return <DottedTrail>{section}</DottedTrail>
  return section
}
