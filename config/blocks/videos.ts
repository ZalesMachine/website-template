import type { BlockBase, Cta, SplitHeading } from '../types'

export type VideoItem = {
  /** URL de YouTube en cualquier formato (watch?v=, youtu.be/, shorts/, embed/). */
  url: string
  /** Título del video. Va como h3 y como nombre accesible del botón de play. */
  title: string
  /** Una línea de contexto: qué se ve, cuánto dura, en qué idioma. */
  description?: string
  /**
   * Miniatura propia, ruta en /public. Sin esto se usa la de YouTube, que es lo
   * normal. Sirve cuando la miniatura del canal no es la que conviene mostrar
   * acá, o para el contenido de ejemplo, que no tiene videos reales.
   */
  thumbnail?: string
}

/**
 * Videos de YouTube en grilla, con miniatura hasta que alguien toca play.
 *
 * Sirve cuando hay videos que muestran el trabajo de verdad (recorridos,
 * casos, la herramienta en pantalla). Un video donde se ve cómo se hace algo
 * prueba más que un párrafo que dice que se hace bien.
 *
 * La lista va a mano en el config y no desde el feed del canal: el sitio se
 * arma sin red, y elegir los videos más alineados a la propuesta vale más que
 * mostrar los últimos. Si se quiere que entren solos, ese es otro bloque, con
 * fetch y revalidate.
 */
export type VideosBlock = BlockBase & {
  type: 'videos'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  /** Tres o seis: la grilla es de tres columnas en escritorio. */
  items: VideoItem[]
  /** El destino de la sección (el canal). Va como botón. */
  cta?: Cta
  /** Un desvío que suma sin competir (todos los recursos). Va como link. */
  secondaryCta?: Cta
}
