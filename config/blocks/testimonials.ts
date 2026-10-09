import type { BlockBase, SplitHeading } from '../types'

/** Prueba social con nombre y cara. */
export type TestimonialsBlock = BlockBase & {
  type: 'testimonials'
  eyebrow: string
  heading: SplitHeading
  /** Textuales. Un testimonio editado se nota y resta credibilidad. */
  items: {
    quote: string
    name: string
    role?: string
    company: string
    /** Ruta en /public. Sin foto usa iniciales. Nunca foto de stock. */
    photo?: string
    /** Link al perfil o al caso. */
    href?: string
  }[]
}
