import type { AccentRole, BlockBase, SplitHeading } from '../types'

export type UseCase = {
  /** El resultado, no la feature: qué lograste. "Sabé qué máquina frena la línea", no "Monitoreo de OEE". */
  title: string
  /** Cómo: qué hacés y qué te ahorrás. Un párrafo. */
  text: string
  /**
   * Color del punto. Sirve para agrupar casos por familia (los de operación en
   * un tono, los de gestión en otro). Por defecto, primary.
   */
  accent?: AccentRole
}

/**
 * Qué podés hacer con esto: casos de uso concretos, antes del inventario.
 *
 * Va ANTES de la lista de componentes o plataformas. Pasar del hero directo a
 * "con qué está hecho" es mostrar un inventario: el comprador necesita ver
 * primero para qué sirve, y recién después con qué. Esta sección contesta "qué
 * hago con esto"; la siguiente, "con qué".
 *
 * Cada tarjeta es un resultado: el título dice qué lograste y el cuerpo dice
 * cómo. Entre cuatro y ocho.
 */
export type UseCasesBlock = BlockBase & {
  type: 'useCases'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  items: UseCase[]
}
