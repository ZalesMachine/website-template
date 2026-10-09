import type { BlockBase, Logo } from '../types'

/** Logos de clientes o integraciones. */
export type LogosBlock = BlockBase & {
  type: 'logos'
  /** Título del bloque. Corto. */
  heading: string
  logos: Logo[]
  /** Dato de refuerzo, ej: "+50 empresas". Opcional. */
  stat?: string
}
