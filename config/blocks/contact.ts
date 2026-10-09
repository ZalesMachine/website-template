import type { BlockBase, Cta, SplitHeading } from '../types'

/**
 * Los datos de contacto, como tarjetas tocables. Sin formulario.
 *
 * Cuándo usarlo: en la página de contacto o al cierre de una página
 * institucional. Para una landing de campaña, `finalCta` con un solo botón
 * convierte más.
 *
 * Por qué sin formulario: un form que no envía a ningún lado real (un mail, un
 * CRM, un webhook) es peor que no tenerlo; el visitante ve "gracias" y su
 * consulta se pierde. Los canales directos convierten porque se ve a dónde va
 * el mensaje.
 *
 * Cada canal aparece si su clave está, y el valor sale de `site.contact` si
 * el bloque no lo trae: así el teléfono se escribe en un solo lugar. Lo que sí
 * va acá es la etiqueta, que es texto visible.
 *
 * Qué evitar: canales que nadie atiende. Un WhatsApp que tarda dos días es
 * peor que no ofrecerlo.
 */
export type ContactBlock = BlockBase & {
  type: 'contact'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Sin `lines`, se arma con `site.contact.address`. */
  address?: { label: string; lines?: string[] }
  /** Sin `value`, `site.contact.phone`. El link `tel:` se arma solo. */
  phone?: { label: string; value?: string }
  /**
   * Sin `value`, `site.contact.whatsapp`. El link a wa.me se arma con los
   * dígitos del valor. `message` precarga el primer mensaje: baja la
   * fricción de quien no sabe cómo arrancar.
   */
  whatsapp?: { label: string; value?: string; message?: string }
  /** Sin `value`, `site.contact.email`. */
  email?: { label: string; value?: string }
  cta?: Cta
}
