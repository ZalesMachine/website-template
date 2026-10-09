import type { AccentRole, BlockBase, SplitHeading } from '../types'

/** Por qué vos y no otro. */
export type DifferentialsBlock = BlockBase & {
  type: 'differentials'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Cada uno tiene que ser algo que un competidor no pueda copiar en una
   * semana, o no es un diferencial.
   */
  items: { title: string; text: string; accent: AccentRole; metric?: string }[]
}
