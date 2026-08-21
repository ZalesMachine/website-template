// components/ui/Section.tsx
// Primitivos que comparten todas las secciones: el contenedor, la etiqueta, el
// título con destacado y la bajada.
//
// Existen para que agregar una sección nueva no implique volver a decidir el
// padding, el ancho máximo y el tamaño del título. Cuando cada sección elige eso
// por su cuenta, el sitio termina con seis ritmos verticales distintos y se ve
// desprolijo sin que se pueda señalar por qué.

import type { ReactNode } from 'react'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { accentClass } from '@/config/theme.config'
import type { AccentRole, SplitHeading } from '@/config/types'

export function Section({
  id,
  children,
  aura = 'section',
  className = '',
}: {
  id: string
  children: ReactNode
  /** 'hero' es más suave; 'none' para secciones seguidas que no deben competir. */
  aura?: 'section' | 'hero' | 'dots' | 'none'
  className?: string
}) {
  const auraClass =
    aura === 'none' ? '' : aura === 'hero' ? 'aura-hero' : aura === 'dots' ? 'aura-dots' : 'aura-section'

  return (
    <section id={id} className={`py-12 md:py-20 ${auraClass} ${className}`}>
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 xl:px-12">{children}</div>
    </section>
  )
}

/** Etiqueta chica arriba del título. Da contexto sin gastar jerarquía. */
export function Eyebrow({
  children,
  accent = 'primary',
}: {
  children: ReactNode
  accent?: AccentRole
}) {
  const a = accentClass[accent]
  return (
    <div className="mb-5 flex justify-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs ${a.borderSoft} ${a.bgSoft} ${a.text}`}
      >
        {children}
      </span>
    </div>
  )
}

/**
 * Título de sección con una parte destacada.
 * Un solo destacado por título: dos compiten y el ojo no sabe dónde ir.
 */
export function Heading({
  content,
  as: Tag = 'h2',
  className = '',
}: {
  content: SplitHeading
  as?: 'h1' | 'h2'
  className?: string
}) {
  const size =
    Tag === 'h1'
      ? 'text-3xl sm:text-4xl md:text-5xl'
      : 'text-2xl md:text-4xl'

  return (
    <Tag
      className={`mx-auto max-w-4xl text-center font-semibold text-white [text-wrap:balance] ${size} ${className}`}
    >
      {content.before}
      <span className="gradient-text">{content.highlight}</span>
      {content.after}
    </Tag>
  )
}

/** Bajada del título. Ancho limitado a propósito: una línea de 120 caracteres
 *  se lee peor que dos de 60. */
export function Lede({ children }: { children: ReactNode }) {
  return (
    <p className="mx-auto mt-3 max-w-2xl text-center text-base text-white/60 md:text-lg">
      {children}
    </p>
  )
}

/** Cabecera completa de sección: etiqueta, título y bajada. */
export function SectionHeader({
  eyebrow,
  heading,
  lede,
  accent = 'primary',
}: {
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  accent?: AccentRole
}) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <MotionWrapper direction="none">
          <Eyebrow accent={accent}>{eyebrow}</Eyebrow>
        </MotionWrapper>
      )}
      <MotionWrapper direction="up" delay={0.05}>
        <Heading content={heading} />
        {lede && <Lede>{lede}</Lede>}
      </MotionWrapper>
    </div>
  )
}

/** Punto de color, el marcador visual del sistema. */
export function Dot({ accent = 'primary' }: { accent?: AccentRole }) {
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentClass[accent].dot}`} />
}

/** Botón principal. */
export function Button({
  href,
  children,
  external,
  variant = 'solid',
}: {
  href: string
  children: ReactNode
  external?: boolean
  variant?: 'solid' | 'outline'
}) {
  const styles =
    variant === 'solid'
      ? 'bg-primary text-background font-bold shadow-[0_0_28px_rgba(0,0,0,0.35)] hover:brightness-105'
      : 'border border-primary text-primary font-semibold hover:bg-primary/10'

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm transition-all ${styles}`}
    >
      {children}
    </a>
  )
}
