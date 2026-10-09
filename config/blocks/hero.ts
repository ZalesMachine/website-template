import type { BlockBase, Cta, SplitHeading, Stat } from '../types'

/** El primer bloque de la página. Lleva el único h1. */
export type HeroBlock = BlockBase & {
  type: 'hero'
  /** Etiqueta chica arriba del h1. Opcional. */
  eyebrow?: string
  /** El único h1 de la página. */
  heading: SplitHeading
  /** Debajo del h1. Dos o tres frases como máximo. Un array son párrafos. */
  sub: string | string[]
  cta: Cta
  /** CTA secundario, opcional. Menos es más acá. */
  ctaSecondary?: Cta
  /**
   * Pruebas duras: números concretos y verificables. Dos o tres. Si no hay
   * números, es mejor omitirlo que poner vaguedades.
   */
  proof?: Stat[]
}
