import type { AccentRole, BlockBase, SplitHeading } from '../types'

/** Cómo funciona, en capas que confluyen en un resultado. */
export type SolutionBlock = BlockBase & {
  type: 'solution'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Las capas o etapas. Tres es el número que se recuerda. */
  layers: { name: string; text: string; accent: AccentRole }[]
  /** El resultado al que llevan las capas. */
  outcome?: string
}
