import type { BlockBase, Cta, Logo } from '../types'

/**
 * Franja de CTA para intercalar entre secciones.
 *
 * Lleva copy distinto en cada posición, nunca un texto genérico repetido: la
 * página ya tiene el CTA del hero, el de pricing y el fijo del teléfono, así
 * que una franja que dice lo mismo dos veces se lee como relleno. Cada una
 * retoma lo que el lector acaba de terminar de leer ("Por estos motivos
 * trabajamos con...", "¿Querés esto conectado a tu planta?").
 */
export type CtaBandBlock = BlockBase & {
  type: 'ctaBand'
  /** Una frase que cierra la sección anterior y abre la acción. */
  text: string
  cta: Cta
  /**
   * Logos chicos debajo, como prueba de una línea. Opcional: la franja es un
   * remate entre secciones, no una sección propia, así que suma unos 28px y no
   * más. La prueba completa, con caso y testimonio, va en su propio bloque.
   */
  logos?: Logo[]
  /** Halo de gradiente animado detrás de la franja, para la invitación que más importa. */
  glow?: boolean
}
