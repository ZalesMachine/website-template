import type { BlockBase, SplitHeading } from '../types'

/** Preguntas frecuentes. Se publican como FAQPage, una sola por URL. */
export type FaqBlock = BlockBase & {
  type: 'faq'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Las preguntas reales que llegan antes de comprar, incluidas las incómodas.
   * Una FAQ que solo tiene preguntas cómodas no sirve para nada.
   */
  items: { q: string; a: string }[]
}
