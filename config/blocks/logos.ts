import type { BlockBase, Logo } from '../types'

/**
 * Logos de clientes, integraciones o respaldos, apenas debajo del hero.
 *
 * Cuándo usarlo: cuando hay logos reconocibles que el cliente puede mostrar.
 * Responde en medio segundo la primera pregunta de todo visitante nuevo ("¿esto
 * es serio?"), y por eso va arriba.
 *
 * Qué lo hace funcionar: un encabezado que diga la verdad sobre qué son esos
 * logos. Clientes, integraciones disponibles y compañías con las que se opera
 * son tres cosas distintas, y presentar una como otra es mentir. El texto sale
 * de acá, así que la responsabilidad de no mentir también.
 *
 * Qué evitar: rellenar con logos irrelevantes o "logo placeholder". Sin logos
 * que mostrar, el bloque se saca de la página. Y no mezclar dos conjuntos en
 * una fila: para eso está `logosSecondary`.
 */
export type LogosBlock = BlockBase & {
  type: 'logos'
  /**
   * Cómo se muestran.
   *  · 'marquee' (default) → carrusel infinito a todo el ancho. Para muchos
   *    logos (ocho o más), donde importa el volumen más que cada uno.
   *  · 'grid' → grilla quieta de tarjetas, con etiqueta por fila. Para
   *    integraciones: el visitante busca SU canal, y uno en movimiento no se
   *    encuentra.
   *  · 'checker' → tablero con marco y cruces. Para pocos logos muy
   *    reconocibles, donde cada nombre es el argumento.
   */
  variant?: 'marquee' | 'grid' | 'checker'
  /** Título del bloque. Corto y fiel a lo que son los logos. */
  heading: string
  logos: Logo[]
  /**
   * Segunda fila, para un conjunto que no se debe mezclar con el primero (ej:
   * canales de venta y paqueterías). En 'marquee' corre en sentido contrario,
   * así se lee que son dos conjuntos. 'checker' la ignora: el tablero es uno.
   */
  logosSecondary?: Logo[]
  /** Etiqueta de cada fila, cuando hay dos. */
  rowLabels?: [string, string]
  /** Dato de refuerzo, ej: "+50 empresas". Opcional. */
  stat?: string
}
