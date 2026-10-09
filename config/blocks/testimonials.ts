import type { BlockBase, SplitHeading, Stat } from '../types'

/**
 * Prueba social con nombre y cara.
 *
 * Cuándo usarlo: cuando hay al menos dos clientes dispuestos a poner nombre,
 * cargo y empresa. Uno solo se lee como el favor de un amigo.
 *
 * Qué lo hace funcionar: que se pueda verificar. Con nombre y empresa, alguien
 * podría buscar a esa persona en LinkedIn y preguntarle. Y que sea textual,
 * con sus imperfecciones de habla: uno pulido suena escrito por la agencia.
 * Los mejores nombran algo que cambió ("bajamos el scrap 18%"), no un adjetivo
 * ("excelente servicio").
 *
 * Qué evitar: "Juan P., cliente satisfecho" (señala que no hay clientes con
 * nombre) y fotos de stock: si alguien reconoce la imagen de banco, se cae la
 * credibilidad de toda la página.
 */
export type TestimonialsBlock = BlockBase & {
  type: 'testimonials'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Textuales. Un testimonio editado se nota y resta credibilidad. */
  items: {
    quote: string
    name: string
    role?: string
    company: string
    /** Ruta en /public. Sin foto usa iniciales. Nunca foto de stock. */
    photo?: string
    /** Link al perfil o al caso. Lo lleva el nombre. */
    href?: string
    /**
     * El número que la cita menciona, destacado arriba (ej: value "-18%",
     * label "de scrap en un trimestre"). Solo si la cita lo respalda: un
     * número que la persona no dijo, puesto al lado de su cara, es inventarle
     * una declaración.
     */
    metric?: Stat
  }[]
}
