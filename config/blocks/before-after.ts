import type { BlockBase, SplitHeading } from '../types'

/**
 * Un tramo de texto del artefacto.
 *  · mark 'bad'  → el error, resaltado en el lado "antes"
 *  · mark 'good' → lo que está bien hecho, resaltado en el lado "después"
 *  · note        → por qué está mal o bien, en pocas palabras. Se numera solo
 *                  y aparece al pie del artefacto, así el texto se lee entero
 *                  y la explicación queda al lado.
 */
export type ArtifactSegment = { text: string; mark?: 'bad' | 'good'; note?: string }

export type Artifact = {
  /** La etiqueta de arriba: "Así no", "Así sí". */
  label: string
  /** Qué es: "un reporte real de fin de mes", "el mismo reporte, por turno". */
  caption?: string
  /** Quién lo manda o lo firma. */
  from?: string
  /** Asunto o título del artefacto. */
  title?: string
  /** Contexto en mono arriba del cuerpo: "para: Jefe de planta", "planta: 120 personas". */
  meta?: string[]
  /**
   * El cuerpo, por párrafos; cada párrafo, una lista de tramos. Un párrafo de
   * un solo tramo marcado se resalta entero.
   */
  paragraphs: ArtifactSegment[][]
}

/**
 * Antes y después: dos artefactos reales lado a lado (un mail, un reporte, una
 * planilla), con los errores marcados en uno y los aciertos anotados en el otro.
 *
 * Es anti-posicionamiento: muestra lo que NO hacés con una pieza concreta en
 * vez de decirlo con adjetivos. "No mandamos mails genéricos" no convence a
 * nadie; un mail genérico real con sus errores señalados, sí, porque el lector
 * ya recibió uno igual.
 *
 * Reglas:
 *  · El "antes" tiene que ser real o indistinguible de uno real. Un ejemplo
 *    exagerado para que quede mal se nota y le resta al "después".
 *  · El "después" es tu forma de hacerlo, con las mismas condiciones: mismo
 *    destinatario, mismo objetivo. Si cambia todo, no se compara nada.
 *  · Pocas marcas y cada una con su nota: tres o cuatro por lado. Todo
 *    resaltado es igual a nada resaltado.
 */
export type BeforeAfterBlock = BlockBase & {
  type: 'beforeAfter'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  before: Artifact
  after: Artifact
}
