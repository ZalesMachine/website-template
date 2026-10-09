import type { AccentRole, BlockBase, SplitHeading } from '../types'

/** Qué se vende, en unidades comprables. */
export type ServicesBlock = BlockBase & {
  type: 'services'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  items: { title: string; text: string; bullets?: string[]; accent: AccentRole }[]
}
