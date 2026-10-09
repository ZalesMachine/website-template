import type { AccentRole, BlockBase, SplitHeading } from '../types'

export type ProcessStep = {
  /** Nombre de la etapa. Un sustantivo o un verbo, corto. */
  name: string
  /** Qué pasa en la etapa, en dos o tres frases. */
  text: string
  /** Quién la ejecuta: una persona, un equipo, una herramienta. En mono, como un dato. */
  owner?: string
  /**
   * Qué recibe el cliente al terminar la etapa. Es lo que convierte la lista en
   * un proceso: una etapa sin entregable es un organigrama y no dice nada.
   */
  deliverable?: string
}

/**
 * "Cómo funciona": el proceso real, etapa por etapa.
 *
 * Publicar el proceso completo parece contraintuitivo (¿no es eso lo que te
 * copian?) y es de lo que más trabaja en la página. Lo que no se copia leyendo
 * es la ejecución, y mostrar el proceso entero baja la incertidumbre de "qué
 * pasa después de que firmo", que es la que frena la decisión.
 *
 * Cada etapa lleva quién la ejecuta y qué recibe el cliente al final.
 */
export type ProcessBlock = BlockBase & {
  type: 'process'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  /** Entre tres y nueve etapas. Se numeran solas, en orden. */
  steps: ProcessStep[]
  /** Color de la línea, los puntos y los números. Por defecto, primary. */
  accent?: AccentRole
}
