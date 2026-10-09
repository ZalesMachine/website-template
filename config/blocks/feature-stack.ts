import type { AccentRole, BlockBase, SplitHeading } from '../types'

export type StackItem = {
  /**
   * El identificador de la pieza, en mono: "line-monitor", "shift-report". Es
   * el título a propósito: la pieza tiene que leerse como software real que
   * existe, no como el nombre comercial de un servicio.
   */
  id: string
  /** Qué es, en palabras de negocio. Va chico debajo del id. */
  title?: string
  /** Qué hace. La primera pregunta del que lee: ¿qué es esto? */
  does: string
  /** Por qué le conviene: qué ahorra, qué evita. */
  helps?: string
  /** Por qué creerte: un dato medido, en mono, al pie de la tarjeta. */
  proof?: string
}

/**
 * Las piezas que componen la oferta, una tarjeta por pieza y en orden de
 * proceso.
 *
 * La tarjeta tiene tres campos y no uno porque el que lee se hace tres
 * preguntas distintas: qué es esto (does), por qué me conviene (helps) y por
 * qué te creo (proof). Un párrafo único las mezcla y no contesta ninguna.
 */
export type FeatureStackBlock = BlockBase & {
  type: 'featureStack'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  items: StackItem[]
  /** Color del id, el punto y el dato. Por defecto, tertiary (el del dato técnico). */
  accent?: AccentRole
}
