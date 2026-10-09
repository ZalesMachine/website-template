import type { BlockBase, Cta, SplitHeading } from '../types'

/** El cierre de la página. */
export type FinalCtaBlock = BlockBase & {
  type: 'finalCta'
  heading: SplitHeading
  sub?: string
  cta: Cta
  note?: string
}
