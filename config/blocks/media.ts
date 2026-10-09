import type { BlockBase, Cta, Img, SplitHeading } from '../types'

/**
 * Una vitrina: texto de un lado y la cosa funcionando del otro. Un video corto
 * de la herramienta en pantalla, o las piezas reales que produce, rotando.
 *
 * Sirve cuando lo que se vende se puede MOSTRAR y mostrarlo dice más que
 * describirlo. La regla es que lo que se ve sea real: una captura de la
 * herramienta, una pieza publicada, un reporte de verdad con los datos
 * tapados. Un mockup genérico hace el efecto contrario.
 *
 * Va `video` o `images`, no los dos. Con los dos, gana el video.
 */
export type MediaBlock = BlockBase & {
  type: 'media'
  eyebrow?: string
  heading: SplitHeading
  /** Qué se está viendo y por qué importa. Uno o dos párrafos cortos. */
  text: string
  cta?: Cta
  /**
   * Video corto, local (en /public). Arranca solo y sin sonido cuando entra en
   * pantalla; con movimiento reducido queda el poster. `controls: true` si
   * tiene voz o dura más que un loop.
   */
  video?: { src: string; poster: Img; controls?: boolean }
  /** Imágenes que rotan una a la vez. El alt de cada una nombra su punto de navegación. */
  images?: Img[]
  /** Una línea en mono debajo del medio: qué es, de dónde sale, cuánto dura. */
  caption?: string
  /** De qué lado va el medio en escritorio. Por defecto, a la derecha. */
  layout?: 'left' | 'right'
}
