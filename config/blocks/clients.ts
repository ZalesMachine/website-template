import type { BlockBase, Logo, SplitHeading } from '../types'

/**
 * Muro de logos de empresas que ya pagan.
 *
 * Cuándo usarlo: más abajo en la página que `logos`, después de explicar qué
 * se vende. Ahí un logo responde "¿quién más confía en esto?" con contexto;
 * puesto antes, es un logo grande sin significado.
 *
 * Distinto de `logos` y la diferencia importa: si los de arriba son
 * integraciones o compañías con las que se opera, presentarlas como clientes
 * es falso. Este bloque es solo para clientes reales.
 *
 * Qué lo hace funcionar: seis, doce o dieciocho logos (filas completas) en
 * gris, que se leen como un conjunto. Qué evitar: logos de una prueba gratuita
 * o de un cliente que se fue.
 */
export type ClientsBlock = BlockBase & {
  type: 'clients'
  eyebrow?: string
  heading: SplitHeading
  lede?: string
  logos: Logo[]
  /** Línea al pie, ej: "Y 30 plantas más en Argentina, Chile y Uruguay". */
  note?: string
}
