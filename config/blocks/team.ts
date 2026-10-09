import type { BlockBase, Img, SplitHeading } from '../types'

/**
 * El equipo: cara, nombre y cargo de quien atiende.
 *
 * Cuándo usarlo: cuando el producto es intangible y la compra es de confianza
 * (servicios, seguros, consultoría). Ver a la persona que te va a atender vale
 * más que tres párrafos de "trayectoria".
 *
 * Qué lo hace funcionar: cargos específicos ("Responsable de integraciones con
 * ERP") y no genéricos ("Consultor"); fotos reales, todas con el mismo
 * encuadre.
 *
 * Qué evitar: avatares de stock o ilustrados; mezclar fotos con y sin fondo.
 * Sin foto, las iniciales: son información real, un avatar vacío repetido diez
 * veces se lee como "sin terminar".
 */
export type TeamBlock = BlockBase & {
  type: 'team'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  members: TeamMember[]
  /**
   * Cuántos se ven antes de "Ver más". Default 4. Diez tarjetas de entrada
   * empujan el resto de la página fuera de la pantalla; quien vino a ver el
   * equipo hace un click sin problema.
   */
  initialVisible?: number
  /** Texto del link al perfil (ej: "LinkedIn"). Sin esto, solo el icono. */
  profileLabel?: string
}

export type TeamMember = {
  name: string
  role: string
  /** Foto cuadrada, mismo encuadre para todos. Nunca de stock. */
  photo?: Img
  /** URL del perfil de LinkedIn. */
  linkedin?: string
}
