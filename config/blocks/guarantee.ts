import type { BlockBase, Cta, SplitHeading } from '../types'

/**
 * La garantía como bloque propio, explicada en pasos.
 *
 * Es la respuesta a la pregunta que más frena una compra de servicios: "¿cómo
 * te compro sin que sea un acto de fe?". Por eso no va como una línea gris
 * debajo del pricing sino con el marco más llamativo del sitio, y explica CÓMO
 * funciona, no solo QUE existe.
 *
 * Reglas para que sea creíble:
 *  · Va en el contrato, y se dice. Una garantía que vive solo en la web es una
 *    frase de marketing.
 *  · El objetivo se arma con los números de cada cliente, así que acá no va un
 *    número fijo: una cifra genérica obliga a prometer lo mismo a negocios que
 *    no se parecen.
 *  · La letra chica dice qué se cuenta y qué no (lo que depende del cliente,
 *    como el cierre de una venta, no se garantiza). Decirlo antes evita la
 *    discusión después.
 *  · Repetirla como pregunta en el bloque `faq`: este bloque es visual, y la
 *    pregunta es lo que llega al FAQPage y a los asistentes de IA.
 *
 * El id por defecto es 'garantia', para que los sellos de las tarjetas de
 * precio (GuaranteeSeal) lleven acá con un ancla fija.
 */
export type GuaranteeBlock = BlockBase & {
  type: 'guarantee'
  /** La etiqueta de arriba: "Garantía · va en el contrato". */
  chip: string
  /** La promesa en una frase. El destacado es la consecuencia para el cliente. */
  heading: SplitHeading
  /** Por qué existe la garantía: la pregunta que contesta. */
  lede?: string
  /** Los pasos previos (armar el objetivo, firmarlo). Dos suele alcanzar. Se numeran solos. */
  steps: { title: string; text: string }[]
  /**
   * El último paso, que es la garantía propiamente dicha: qué pasa si no se
   * llega. Va resaltado. Si cambia según la modalidad (servicio, in-house),
   * una rama por modalidad, cada una con su `label`.
   */
  outcome: { title: string; branches: { label?: string; text: string }[] }
  /** Qué se cuenta, qué no se promete y por qué no hay un número. */
  finePrint?: string
  cta?: Cta
  /** Un link secundario debajo del botón (una calculadora, un caso). */
  link?: Cta
}
