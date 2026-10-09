import type { AccentRole, BlockBase, IconToken, SplitHeading } from '../types'

/**
 * Por qué vos y no otro.
 *
 * Va después del problema porque es la pregunta que el visitante se hace en
 * ese momento: "bueno, ¿y por qué vos?". El filtro para cada item: si un
 * competidor lo puede copiar en una semana, es una característica y no un
 * diferencial. "Atención personalizada" no pasa; "operamos el sistema con tu
 * equipo hasta que lo usa solo" sí, porque implica organizarse distinto.
 *
 * Variantes:
 *  · 'grid' (default): todos a la vista. Para cuando el visitante necesita
 *    compararlos, o son más de seis.
 *  · 'carousel3d': los iconos orbitan y el del frente se abre en tarjeta. Para
 *    tres a seis diferenciales cortos en un sitio que quiere mostrar producto.
 *    Con movimiento reducido cae a la grilla.
 */
export type DifferentialsBlock = BlockBase & {
  type: 'differentials'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Los que llevan `metric` funcionan mejor: un dato concreto es verificable,
   * un adjetivo no.
   */
  items: {
    title: string
    text: string
    /** Acento de la tarjeta. Sin definir, se alternan los tres. */
    accent?: AccentRole
    /** Dato corto en cápsula: "3 semanas", "0 inversión". */
    metric?: string
    /** En 'carousel3d' es lo que orbita; sin icono se muestra el número. */
    icon?: IconToken
  }[]
  variant?: 'grid' | 'carousel3d'
}
