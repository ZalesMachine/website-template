import type { BlockBase, SplitHeading } from '../types'

export type LimitItem = { title: string; text: string }

/**
 * Lo que obtenés, y lo que no hacemos.
 *
 * Los límites honestos suben la credibilidad de todo lo demás: un proveedor
 * que dice que no a algo se lee como alguien que sabe qué hace bien. Pero el
 * orden importa. Una primera versión que abre con las restricciones es honesta
 * e ilegible como propuesta: el comprador lee qué NO gana antes de entender qué
 * gana. Por eso la columna grande es lo que obtiene, con el beneficio primero y
 * el dato después, y los límites van al costado y al pie.
 *
 * La aclaración incómoda (lo que no se entrega, lo que no se exporta) va en
 * `included.note`, al pie: dicha después de entender qué se gana, se lee como
 * la razón del precio y no como una letra chica.
 */
export type LimitsBlock = BlockBase & {
  type: 'limits'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  /** La columna grande: lo que el cliente obtiene. Títulos que dicen el resultado. */
  included: { title: string; items: LimitItem[]; note?: string }
  /**
   * Una aclaración en tarjeta propia, opcional: dónde corre, de quién son las
   * cuentas, qué queda del lado del cliente.
   */
  aside?: { title: string; text: string }
  /**
   * Lo que no hacen, cada cosa con su por qué. Un "no hacemos X" sin motivo se
   * lee como "no sabemos"; con motivo, como foco.
   */
  excluded: { title: string; items: LimitItem[] }
}
