// components/ui/Section.tsx
// Primitivos que comparten todos los bloques: el contenedor, la etiqueta, el
// título con destacado, la bajada, el botón.
//
// Existen para que agregar un bloque nuevo no implique volver a decidir el
// padding, el ancho máximo y el tamaño del título. Cuando cada bloque elige eso
// por su cuenta, el sitio termina con seis ritmos verticales distintos y se ve
// desprolijo sin que se pueda señalar por qué.
//
// Colores SOLO por rol (text-heading, text-muted, border-line...). Ver
// tailwind.config.ts para la lista.

import type { ReactNode } from 'react'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { LiquidMetalButton } from '@/components/ui/LiquidMetalButton'
import { accentClass, theme } from '@/config/theme.config'
import { externalProps } from '@/lib/cta'
import type { AccentRole, Cta, SplitHeading } from '@/config/types'

/** Ancho y márgenes laterales del contenido. Uno solo para todo el sitio. */
export const CONTAINER = 'mx-auto w-full max-w-screen-xl px-4 sm:px-6 xl:px-12'

export function Section({
  id,
  children,
  aura = 'section',
  className = '',
  tight = false,
}: {
  id: string
  children: ReactNode
  /** 'hero' es más suave; 'none' para bloques seguidos que no deben competir. */
  aura?: 'section' | 'hero' | 'dots' | 'none'
  className?: string
  /** Menos aire arriba y abajo, para bloques chicos (logos, una franja de CTA). */
  tight?: boolean
}) {
  const auraClass =
    aura === 'none' ? '' : aura === 'hero' ? 'aura-hero' : aura === 'dots' ? 'aura-dots' : 'aura-section'

  return (
    <section id={id} className={`${tight ? 'py-10 md:py-14' : 'py-14 md:py-24'} ${auraClass} ${className}`}>
      <div className={CONTAINER}>{children}</div>
    </section>
  )
}

/** Etiqueta chica arriba del título. Da contexto sin gastar jerarquía. */
export function Eyebrow({
  children,
  accent = 'primary',
  align = 'center',
}: {
  children: ReactNode
  accent?: AccentRole
  align?: 'center' | 'left'
}) {
  return (
    <div className={`mb-5 flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
      <Chip accent={accent}>{children}</Chip>
    </div>
  )
}

/** Píldora con el acento. La usan el eyebrow, las pruebas del hero, los títulos en cápsula. */
export function Chip({
  children,
  accent = 'primary',
  size = 'md',
}: {
  children: ReactNode
  accent?: AccentRole
  size?: 'sm' | 'md'
}) {
  const a = accentClass[accent]
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-mono ${a.borderSoft} ${a.bgSoft} ${a.text} ${
        size === 'sm' ? 'px-3 py-1 text-[11px]' : 'px-4 py-1.5 text-xs'
      }`}
    >
      {children}
    </span>
  )
}

/**
 * Título con una parte destacada.
 * Un solo destacado por título: dos compiten y el ojo no sabe dónde ir.
 */
export function Heading({
  content,
  as: Tag = 'h2',
  className = '',
  align = 'center',
}: {
  content: SplitHeading
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  align?: 'center' | 'left'
}) {
  const size =
    Tag === 'h1'
      ? 'text-[2rem] leading-[1.1] sm:text-5xl md:text-6xl'
      : Tag === 'h2'
        ? 'text-[1.7rem] leading-tight md:text-[2.6rem]'
        : 'text-xl md:text-2xl'

  return (
    <Tag
      className={`font-display font-semibold tracking-tight text-heading [text-wrap:balance] ${size} ${
        align === 'center' ? 'mx-auto max-w-4xl text-center' : 'max-w-3xl text-left'
      } ${className}`}
    >
      {content.before}
      {content.breakBefore && <br className="hidden md:block" />}
      <span className="gradient-text">{content.highlight}</span>
      {content.after}
    </Tag>
  )
}

/** SplitHeading a texto plano, para atributos (alt, aria-label, title). */
export function headingText(h: SplitHeading): string {
  return `${h.before}${h.highlight}${h.after ?? ''}`
}

/** Bajada del título. Ancho limitado: una línea de 120 caracteres se lee peor que dos de 60. */
export function Lede({ children, align = 'center' }: { children: ReactNode; align?: 'center' | 'left' }) {
  return (
    <p
      className={`mt-4 max-w-2xl text-base text-muted md:text-lg ${
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      }`}
    >
      {children}
    </p>
  )
}

/** Cabecera completa: etiqueta, título y bajada. */
export function SectionHeader({
  eyebrow,
  heading,
  lede,
  accent = 'primary',
  align = 'center',
  blur = false,
}: {
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  accent?: AccentRole
  align?: 'center' | 'left'
  blur?: boolean
}) {
  return (
    <div className="mb-10 md:mb-14">
      {eyebrow && (
        <MotionWrapper direction="none">
          <Eyebrow accent={accent} align={align}>
            {eyebrow}
          </Eyebrow>
        </MotionWrapper>
      )}
      <MotionWrapper direction="up" delay={0.05} blur={blur}>
        <Heading content={heading} align={align} />
        {lede && <Lede align={align}>{lede}</Lede>}
      </MotionWrapper>
    </div>
  )
}

/** Punto de color, el marcador visual del sistema. */
export function Dot({ accent = 'primary' }: { accent?: AccentRole }) {
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentClass[accent].dot}`} />
}

/** Atributos de un link externo. Todo link que abre otra pestaña lleva rel de seguridad. */
export { externalProps } from '@/lib/cta'

/** Botón. Recibe el Cta del config tal cual. */
export function Button({
  cta,
  variant = 'solid',
  className = '',
  children,
}: {
  cta: Cta
  variant?: 'solid' | 'outline' | 'ghost'
  className?: string
  /** Contenido extra después del label (un icono, una flecha). */
  children?: ReactNode
}) {
  if (variant === 'solid' && theme.buttons === 'metal') return <LiquidMetalButton cta={cta} className={className} />
  const styles =
    variant === 'solid'
      ? 'bg-primary-strong text-on-primary font-semibold shadow-[0_0_28px_var(--accent-primary-22)] hover:brightness-105'
      : variant === 'outline'
        ? 'border border-primary-strong text-primary-strong font-semibold hover:bg-primary/10'
        : 'text-heading font-medium underline-offset-4 hover:underline'

  return (
    <a
      href={cta.href}
      {...externalProps(cta.external)}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm transition-all ${styles} ${className}`}
    >
      {cta.label}
      {children}
    </a>
  )
}

/** Tarjeta base. `gradient` es la del borde de marca; `plain`, borde de línea. */
export function cardClass(kind: 'plain' | 'gradient' = 'plain'): string {
  return kind === 'gradient'
    ? 'gradient-card rounded-card'
    : 'rounded-card border border-line bg-surface shadow-card transition-[border-color,box-shadow] hover:border-line-strong'
}
