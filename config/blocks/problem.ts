import type { BlockBase, SplitHeading } from '../types'

/** Los dolores del cliente, antes de la solución. */
export type ProblemBlock = BlockBase & {
  type: 'problem'
  eyebrow: string
  heading: SplitHeading
  /** Una frase que enmarca la lista. Opcional. */
  lede?: string
  /**
   * Los dolores, en las palabras del cliente. No inventar: sacarlos de calls,
   * mails o reviews. Entre cuatro y seis; más de seis diluye.
   */
  items: { label: string; text: string }[]
}
