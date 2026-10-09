import type { AccentRole, BlockBase, IconToken, SplitHeading } from '../types'

/**
 * Por dónde contactarnos y qué pasa después.
 *
 * Cuándo usarlo: en una página a la que se llega con un problema (denunciar
 * un siniestro, reportar una falla, pedir soporte). Quien llega acá quiere
 * resolverlo YA: los canales van arriba, grandes y tocables, antes de
 * cualquier explicación.
 *
 * Qué lo hace funcionar: uno o dos canales `featured` (la acción que deja
 * registro, ej: el formulario de reclamo), el resto chicos, y los pasos
 * numerados de lo que sigue. Ver el proceso baja la ansiedad de quien está
 * decidiendo si escribir.
 *
 * Qué evitar: cuatro canales del mismo tamaño (el mail compite con el
 * formulario formal) y pasos vagos ("nos ponemos en contacto"). Cada paso
 * dice quién hace qué y en cuánto tiempo.
 */
export type ChannelsBlock = BlockBase & {
  type: 'channels'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  channels: Channel[]
  /** Título sobre los canales chicos (ej: "O escribinos directo"). */
  compactLabel?: string
  /** Lo que pasa después de contactar, en orden. Entre tres y cinco pasos. */
  steps?: { title: string; text: string; icon: IconToken }[]
  /** Título sobre los pasos (ej: "Qué pasa después del reclamo"). */
  stepsLabel?: string
  /** Nota al pie (horarios, aclaraciones legales). */
  note?: string
}

export type Channel = {
  /** Qué es el canal (ej: "Formulario de reclamo", "WhatsApp"). */
  label: string
  /** Lo que se ve como dato (el número, el mail, "Completar formulario"). */
  value: string
  href: string
  icon: IconToken
  accent: AccentRole
  /** Canal principal: tarjeta grande. Uno o dos como máximo. */
  featured?: boolean
  /** Aclaración corta debajo del canal. Solo en los destacados. */
  note?: string
  /** Default: true si el href empieza con http. */
  external?: boolean
}
