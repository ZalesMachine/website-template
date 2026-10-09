import type { BlockBase, Cta, IconToken, SplitHeading } from '../types'

/**
 * Lo que tu producto mira, mide o conecta, en racimo alrededor de tu marca.
 *
 * Sirve para tres cosas distintas: los criterios que el producto evalúa, las
 * integraciones con las que se conecta, o las áreas que cubre un servicio. Lo
 * que comunica el racimo es que todo converge en un mismo lugar, y ese lugar
 * es la marca (va su isologo en el centro, con el borde encendido).
 *
 * Cada item lleva etiqueta además del icono: un icono solo es un jeroglífico.
 * Etiquetas de una a tres palabras; más largas no entran en la tarjeta.
 * Funciona con cualquier cantidad, pero entre cuatro y ocho se lee como
 * constelación; con más se vuelve una grilla.
 */
export type CriteriaBlock = BlockBase & {
  type: 'criteria'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  items: { label: string; icon?: IconToken }[]
  cta?: Cta
  /** Aclaración debajo del CTA. */
  note?: string
}
