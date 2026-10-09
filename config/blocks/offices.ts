import type { BlockBase, Img, SplitHeading } from '../types'

/**
 * Las oficinas, con el mapa al costado.
 *
 * Cuándo usarlo: cuando la cercanía física es parte de lo que se compra (un
 * bróker, un servicio técnico, una red de sucursales). Saber que hay una
 * oficina a treinta cuadras y no a mil kilómetros decide.
 *
 * Qué lo hace funcionar: la casa central marcada distinto (`main`); doce
 * ciudades listadas iguales son doce datos sin jerarquía y el visitante no
 * sabe a cuál llamar. Direcciones completas, no solo la ciudad.
 *
 * Qué evitar: oficinas que son un representante ocasional. Si no hay alguien
 * que atienda, no es una oficina.
 */
export type OfficesBlock = BlockBase & {
  type: 'offices'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Mapa ESTÁTICO (un SVG o PNG en /public con los puntos marcados), no un
   * iframe de Google Maps. El iframe pesa cerca de un mega, carga cookies de
   * terceros que un banner de consentimiento tendría que declarar, mueve el
   * layout al cargar y en mobile se roba el scroll. Para "cómo llego" está el
   * `href` de cada oficina, que abre la app de mapas del teléfono.
   */
  map?: Img
  items: Office[]
  /** Etiqueta de la casa central (ej: "Casa central"). */
  mainLabel?: string
  /** Nota al pie, ej: "Atención presencial con turno". */
  note?: string
}

export type Office = {
  city: string
  address?: string
  /** La casa central. Va primera y destacada. Una sola. */
  main?: boolean
  /** Link a la ubicación en un mapa. Abre en pestaña nueva. */
  href?: string
}
