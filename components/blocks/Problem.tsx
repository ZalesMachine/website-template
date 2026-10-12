// components/blocks/Problem.tsx
// Los dolores del cliente, antes de hablar de la solución.
//
// Por qué el problema va antes que la solución: alguien que no siente el
// problema no puede valorar la solución. Esta sección existe para que el
// visitante piense "esto me pasa a mí", y ese reconocimiento es lo que lo deja
// receptivo a lo que sigue.
//
// La regla que hace o rompe esta sección: los dolores tienen que estar en las
// palabras del cliente, sacadas de calls, mails o reviews reales. Un dolor
// escrito por el equipo de marketing suena a marketing y el visitante no se
// reconoce.
//
// Dos layouts (ver config/blocks/problem.ts):
//  · grid: módulos en falla, con LED rojo que late y un barrido de diagnóstico
//    (ZalesMachine). Los LED son el único lugar del sistema donde aparece el
//    rojo: si se usa de adorno en otra sección, deja de significar "esto está
//    mal".
//  · bento: anchos distintos (un cliente). Cuando todas las tarjetas miden lo
//    mismo, el ojo las lee como lista y les da el mismo peso; con anchos
//    distintos hay un orden de lectura y el dolor que más duele se lleva el
//    espacio.

import type { CSSProperties } from 'react'
import { Icon } from '@/components/ui/Icon'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { PlusMark } from '@/components/ui/PlusMark'
import { Section, SectionHeader } from '@/components/ui/Section'
import { FluidParticles } from '@/components/ui/FluidParticles'
import { ParticleWave } from '@/components/ui/ParticleWave'
import { SonarGrid } from '@/components/ui/SonarGrid'
import type { ProblemBlock } from '@/config/blocks/problem'
import type { Lang } from '@/config/types'

type Item = ProblemBlock['items'][number]

/**
 * El ritmo del bento sobre seis columnas: filas de 4+2 y 2+4 alternadas. Si la
 * cantidad es impar, el último ocupa la fila entera, así nunca queda un hueco
 * al final (con un cliente, cinco dolores dejaban un tercio de fila vacío).
 */
function bentoSpan(i: number, total: number): string {
  const lastAlone = total % 2 === 1 && i === total - 1
  if (lastAlone) return 'sm:col-span-2 lg:col-span-6'
  const row = Math.floor(i / 2)
  const first = i % 2 === 0
  return (row % 2 === 0) === first ? 'lg:col-span-4' : 'lg:col-span-2'
}

function GridCard({ item, i }: { item: Item; i: number }) {
  return (
    <article
      className="scan-sweep flex h-full min-w-0 flex-col gap-3 rounded-card border border-line bg-surface p-5 transition-[border-color,box-shadow] hover:border-danger/40 hover:shadow-card md:p-6"
      style={{ '--scan-delay': `${i * 0.9}s`, '--scan-color': 'var(--danger)' } as CSSProperties}
    >
      {/* El dolor es el título de la tarjeta, no una etiqueta: se lee antes que
          el párrafo. El icono va en su caja con el LED en la esquina; el LED
          late porque un módulo en falla parpadea y uno quieto parece apagado. */}
      <div className="flex items-center gap-3.5">
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-danger/25 bg-danger/10 text-danger">
          {item.icon && <Icon name={item.icon} size={20} />}
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse rounded-full bg-danger shadow-[0_0_8px_var(--danger)] ring-2 ring-surface" />
        </span>
        <h3 className="min-w-0 font-display text-lg font-semibold leading-snug tracking-tight text-heading md:text-xl">
          {item.label}
        </h3>
      </div>
      <p className="text-[15px] leading-relaxed text-body">{item.text}</p>
      {/* El dato duro al pie y en mono: cierra la tarjeta sin meterse en el
          párrafo. mt-auto lo alinea entre tarjetas de distinto largo. */}
      {item.detail && (
        <p className="mt-auto pt-3 font-mono text-[13px] leading-relaxed text-danger/80">{item.detail}</p>
      )}
    </article>
  )
}

function BentoCard({ item }: { item: Item }) {
  return (
    <div className="relative flex h-full min-w-0 flex-col gap-4 rounded-card border border-dashed border-line bg-background p-6 transition-colors hover:border-primary/40 md:p-8">
      <PlusMark at="tl" className="text-primary/35" />
      <PlusMark at="tr" className="text-primary/35" />
      <PlusMark at="bl" className="text-primary/35" />
      <PlusMark at="br" className="text-primary/35" />

      {/* El título va en una cápsula con halo y el icono adentro. Sobre el
          sonar, un título sin fondo pierde contraste cuando le pasa una onda
          por detrás; la cápsula lo despega. El radio no es rounded-full: en
          tarjetas angostas el título rompe a dos líneas y una píldora perfecta
          queda deforme. */}
      <div className="flex">
        <span className="inline-flex min-w-0 items-start gap-3 rounded-3xl border border-primary/35 bg-primary/10 px-4 py-3 shadow-[0_0_0_5px_rgba(var(--accent-primary-rgb),0.06),0_8px_22px_var(--accent-primary-22)]">
          {item.icon && <Icon name={item.icon} size={20} className="mt-0.5 shrink-0 text-primary-strong" />}
          <h3 className="min-w-0 text-lg font-semibold leading-snug tracking-tight text-primary-strong md:text-xl">
            {item.label}
          </h3>
        </span>
      </div>
      <p className="text-[15px] leading-relaxed text-muted">{item.text}</p>
      {item.detail && <p className="mt-auto font-mono text-[13px] text-faint">{item.detail}</p>}
    </div>
  )
}

export function Problem({ block }: { block: ProblemBlock; lang: Lang }) {
  const variant = block.variant ?? 'grid'
  const sonar = block.background === 'sonar'
  const canvasBg = block.background === 'fluid' || block.background === 'wave'

  const section = (
    // Con sonar, el aura se apaga: dos fondos superpuestos y uno tapa al otro.
    <Section id={block.id ?? 'problem'} aura={sonar || canvasBg || block.background === 'spotlight' ? 'none' : 'section'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" />

      {variant === 'bento' ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {block.items.map((item, i) => (
            <MotionWrapper key={item.label} delay={i * 0.07} className={`min-w-0 ${bentoSpan(i, block.items.length)}`}>
              <BentoCard item={item} />
            </MotionWrapper>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item, i) => (
            <MotionWrapper key={item.label} delay={i * 0.06} className="h-full min-w-0">
              <GridCard item={item} i={i} />
            </MotionWrapper>
          ))}
        </div>
      )}

      {/* El veredicto: centrado y grande, no como cita al pie. Es la bisagra
          con la solución, y el destacado es la primera vez que aparece la
          respuesta. */}
      {block.verdict && (
        <MotionWrapper direction="up" delay={0.3}>
          <p className="mx-auto mt-14 max-w-3xl text-center text-xl font-semibold leading-snug text-muted [text-wrap:balance] md:text-2xl">
            {block.verdict.before}
            <span className="gradient-text">{block.verdict.highlight}</span>
            {block.verdict.after}
          </p>
        </MotionWrapper>
      )}
    </Section>
  )

  // Fondos de lienzo: van detrás, con el mismo claro arriba que el sonar para
  // que no pasen por detrás del titular.
  const clearing = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-72"
      style={{ background: 'radial-gradient(46% 70% at 50% 32%, var(--bg) 0%, var(--bg) 40%, transparent 80%)' }}
    />
  )
  if (block.background === 'fluid') return <FluidParticles brightness={0.32} density={1 / 1100}>{section}{clearing}</FluidParticles>
  if (block.background === 'wave') return <ParticleWave>{section}{clearing}</ParticleWave>
  // Un foco de luz suave detrás de la grilla: deja que manden las tarjetas.
  if (block.background === 'spotlight') {
    return (
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(55% 45% at 50% 62%, var(--accent-primary-22) 0%, transparent 70%), radial-gradient(30% 25% at 50% 62%, var(--accent-primary-07) 0%, transparent 100%)',
          }}
        />
        {section}
      </div>
    )
  }
  if (!sonar) return section

  // El sonar va DETRÁS de la sección. El claro de arriba evita que los puntos
  // pasen por detrás del titular y le coman legibilidad, igual que en el hero.
  return (
    <SonarGrid>
      {section}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-72"
        style={{ background: 'radial-gradient(46% 70% at 50% 32%, var(--bg) 0%, var(--bg) 40%, transparent 80%)' }}
      />
    </SonarGrid>
  )
}
