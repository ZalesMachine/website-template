import type { AccentRole, BlockBase, SplitHeading } from '../types'

/**
 * El valor de una celda:
 *  · true       → lo tiene (tilde)
 *  · false      → no lo tiene (anillo vacío)
 *  · 'partial'  → a medias (anillo medio lleno)
 *  · otro texto → lo tiene con reservas, dicho en pocas palabras ("por
 *                 separado", "reporte mensual"). Dos o tres palabras: es una
 *                 celda, no un párrafo.
 * El sí, no y parcial se anuncian a los lectores de pantalla con los textos de
 * ui.config (yes, no, partial).
 */
export type MatrixCell = boolean | 'partial' | (string & {})

export type MatrixColumn = {
  /** Nombre de la alternativa. Corto: entra en dos renglones de una columna angosta. */
  name: string
  /**
   * La columna propia. Una sola. Arranca prendida (es el ancla contra la que se
   * comparan las demás) y sus tildes van en el color primario.
   */
  highlight?: boolean
  /**
   * Tono del rectángulo de la columna. Por defecto la destacada va en primary y
   * el resto rota entre secondary, tertiary y neutral. Pisarlo solo si dos
   * columnas vecinas quedan del mismo tono y se leen como la misma cosa.
   */
  accent?: AccentRole | 'neutral'
}

/**
 * La matriz de alternativas: tu oferta contra las otras formas de resolver lo
 * mismo, criterio por criterio.
 *
 * Cómo escribirla para que convenza:
 *  · Las alternativas son las que el comprador de verdad considera (hacerlo
 *    con gente propia, una agencia, solo herramientas, no hacer nada), no
 *    competidores con nombre.
 *  · Los criterios son lo que el comprador evalúa, en sus palabras. Entre cinco
 *    y ocho.
 *  · Las otras columnas tienen tildes. Una matriz donde una columna gana todo
 *    se lee como panfleto y le baja credibilidad al resto de la página: las
 *    concesiones son las que hacen creíbles las diferencias reales.
 *  · La columna destacada va primera, pegada al criterio: en un teléfono la
 *    primera columna queda fija y solo entra UNA más a su lado.
 */
export type ComparisonMatrixBlock = BlockBase & {
  type: 'comparisonMatrix'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  /** Entre tres y cinco. Más de cinco no se puede comparar de un vistazo. */
  columns: MatrixColumn[]
  /** Una celda por columna, en el mismo orden que `columns`. */
  rows: { criterion: string; cells: MatrixCell[] }[]
  /**
   * Aviso que se ve solo en el teléfono: "Deslizá para ver el resto". Sin esto
   * nadie descubre que la tabla se desliza: se ven el criterio y una columna, y
   * las otras quedan fuera de cuadro sin ninguna señal.
   */
  swipeHint?: string
  /** Nota al pie: vigencia, de dónde salen los datos. */
  note?: string
  /**
   * En escritorio, la sección se queda quieta mientras se prenden las
   * columnas. Por defecto, sí con hasta 7 filas; con más, la sección no entra
   * en una pantalla y fijarla sería recortarla.
   */
  pin?: boolean
}
