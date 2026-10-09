import type { BlockBase, Cta, SplitHeading } from '../types'

/** Precios visibles. */
export type PricingBlock = BlockBase & {
  type: 'pricing'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Nota de vigencia. Los precios envejecen: dejar claro desde cuándo. */
  validity?: string
  plans: {
    name: string
    price: string
    /** "por mes", "por proyecto". */
    unit?: string
    text: string
    features: string[]
    cta: Cta
    /** Destaca visualmente este plan. Solo uno. */
    featured?: boolean
    /** Aclaración al pie del plan. */
    note?: string
  }[]
}
