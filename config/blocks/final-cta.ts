import type { BlockBase, Cta, SplitHeading } from '../types'

/** El cierre de la página. */
export type FinalCtaBlock = BlockBase & {
  type: 'finalCta'
  heading: SplitHeading
  sub?: string
  cta: Cta
  note?: string
  /**
   * Las soluciones orbitando la marca, con un puntero que las recorre. Para un
   * sitio con varias ofertas: el cierre recuerda que hay una puerta para cada
   * visitante. Hasta 5; con href, cada chip lleva a su página.
   */
  orbit?: { label: string; href?: string }[]
}
