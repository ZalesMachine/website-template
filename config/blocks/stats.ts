import type { BlockBase, SplitHeading, Stat } from '../types'

/**
 * Los números del negocio, solos.
 *
 * En un rubro donde todos dicen los mismos adjetivos ("experiencia",
 * "confianza", "compromiso"), un número verificable es lo único que
 * diferencia. Funciona con tres a seis números, cada uno con su unidad escrita
 * ("+40 plantas", "3 semanas", "-18% de scrap") y una etiqueta que diga de qué
 * es el número. Un número sin fuente es una opinión: `source` lo resuelve.
 *
 * Variantes:
 *  · 'cards' (default): tarjetas con el número grande. Para tres o cuatro
 *    números que son el argumento central de la página.
 *  · 'band': franja con fondo de superficie, todos en una fila. Para seis
 *    números de escala justo debajo del hero. En mobile, si no entran, pasan
 *    en carrusel.
 */
export type StatsBlock = BlockBase & {
  type: 'stats'
  eyebrow?: string
  /** Opcional: en 'band' muchas veces los números solos dicen más que un título. */
  heading?: SplitHeading
  lede?: string
  /**
   * Los números. `value` como string con su formato ("+18.000", "USD 1,2 M"):
   * se anima solo la parte numérica y el resto queda igual.
   */
  items: Stat[]
  variant?: 'cards' | 'band'
  /** false apaga la cuenta desde cero. Default true. */
  animate?: boolean
  /** De dónde salen los números ("Datos de 40 plantas, 2025"). */
  source?: string
}
