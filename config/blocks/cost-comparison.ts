import type { AccentRole, BlockBase, SplitHeading } from '../types'

export type CostOption = {
  /** Cómo se llama el camino: "Contratar a alguien", "Una agencia", "Vertio". */
  name: string
  /** La cifra que se compara primero: el costo del primer año, por mes. */
  price: string
  /** Aclaración de la cifra: "por año", "más tus propias licencias". */
  priceNote?: string
  /**
   * Las filas de la comparación. Conviene que todas las opciones usen las
   * mismas etiquetas y en el mismo orden: en escritorio las filas se alinean de
   * tarjeta a tarjeta, y así se lee como una tabla.
   */
  rows: { label: string; value: string }[]
  /** La conclusión de la columna, en una frase. */
  verdict?: string
  /** La opción propia. Una sola: va con el borde de marca y los valores en primario. */
  featured?: boolean
  /**
   * La opción que no vendés (contratar a alguien, no hacer nada). Va apagada:
   * es el fondo contra el que se leen las otras, no una opción a elegir.
   */
  dimmed?: boolean
}

/**
 * "Contratar a alguien vs. tener el sistema": las formas de resolver lo mismo,
 * con números.
 *
 * El eje no es "armar vs. comprar" sino CUÁNTAS MANOS QUERÉS ENCIMA: quién lo
 * opera y cuánto te cuesta averiguar si funciona. Si vendés dos modalidades
 * (lo operamos nosotros / lo operás vos), las dos van como opciones hermanas y
 * la que no vendés va apagada.
 *
 * Reglas:
 *  · Cada número tiene que poder defenderse en una call. Los tuyos salen de tu
 *    pricing (por eso se mueven cuando se mueve el precio); los ajenos, de
 *    rangos de mercado que el comprador reconoce.
 *  · A un tercero no se le inventa una cifra: si no hay número, la celda
 *    describe la restricción ("se va con la persona").
 *  · La nota de vigencia no es opcional: un costo viejo sin fecha es una
 *    promesa que no se puede cumplir.
 */
export type CostComparisonBlock = BlockBase & {
  type: 'costComparison'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  /**
   * El resumen antes del detalle: lo que se lleva alguien que escanea y no lee
   * las columnas. Tres como máximo, y que salgan literales de las columnas: si
   * aparece un número nuevo acá, nadie sabe de dónde vino.
   */
  highlights?: { value: string; label: string; accent?: AccentRole }[]
  /** Entre 2 y 4. La propia, primera: en el teléfono es la que se ve sin bajar. */
  options: CostOption[]
  /** Vigencia de las cifras. */
  note?: string
}
