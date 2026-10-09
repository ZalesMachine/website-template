import type { BlockBase, Cta, SplitHeading } from '../types'

/**
 * Una tabla que acompaña una respuesta: la repite en filas, para leerla de un
 * vistazo (precios por mercado, costos por plan). La prosa de `a` tiene que
 * decir lo mismo SIN la tabla, porque es lo único que leen el JSON-LD y los
 * agentes que no renderizan HTML.
 */
export type FaqTable = {
  /** Encabezados de columna. */
  head: string[]
  /** Filas, una celda por columna. La primera celda es la etiqueta de la fila. */
  rows: string[][]
  /** Nota al pie de la tabla: vigencia, fuente, moneda. */
  note?: string
}

export type FaqItem = {
  /** La pregunta, como la haría el cliente. Texto plano: va al FAQPage. */
  q: string
  /** La respuesta completa, en prosa. Texto plano: va al FAQPage. */
  a: string
  /** Un artículo que desarrolla la respuesta. Va debajo, como "Leer más". */
  link?: Cta
  /** Una tabla que repite la respuesta en filas. Ver FaqTable. */
  table?: FaqTable
}

/** Preguntas frecuentes. Se publican como FAQPage, una sola por URL. */
export type FaqBlock = BlockBase & {
  type: 'faq'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Las preguntas reales que llegan antes de comprar, incluidas las incómodas.
   * Una FAQ que solo tiene preguntas cómodas no sirve para nada.
   *
   * Si la página tiene un bloque `guarantee`, conviene repetir la garantía acá
   * como pregunta ("¿Cómo funciona la garantía?"): el bloque es visual, y la
   * pregunta es lo que llega al FAQPage y a los asistentes de IA.
   */
  items: FaqItem[]
}
