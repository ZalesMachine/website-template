import type { AccentRole, BlockBase, IconToken, Img, SplitHeading } from '../types'

/**
 * Qué se vende, en unidades comprables.
 *
 * Cuándo usarlo: siempre que haya más de una cosa para contratar. Distinto de
 * `solution`, que explica CÓMO funciona: un visitante puede entender el método
 * y seguir sin saber qué está comprando, y eso frena la decisión.
 *
 * Qué lo hace funcionar: títulos que sean el nombre de lo que se contrata
 * ("Implementación", "Operación mensual"), no beneficios abstractos; un texto
 * de una o dos líneas; tres o cuatro bullets concretos.
 *
 * Qué evitar: diez bullets por servicio (lo que importaba se pierde en el
 * relleno) y mezclar criterios visuales: si una tarjeta lleva logo y las otras
 * icono, se ve peor que todas con icono.
 */
export type ServicesBlock = BlockBase & {
  type: 'services'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Con cuatro u ocho items la grilla pasa a cuatro columnas: en tres, el
   * cuarto quedaba solo en una fila y se leía como un error de maquetado.
   */
  items: ServiceItem[]
}

export type ServiceItem = {
  title: string
  text: string
  bullets?: string[]
  accent: AccentRole
  /**
   * Lo que va arriba del título, en orden de prioridad:
   *  · `image` → ilustración propia que ocupa la cabecera de la tarjeta y
   *    crece apenas al pasar el mouse. Solo si la marca tiene un set propio:
   *    una ilustración de banco al lado del resto del sitio se nota.
   *  · `logo`  → la marca de la unidad (un sublogo). Mejor que un icono cuando
   *    la unidad existe con nombre propio.
   *  · `icon`  → un icono del registro, en una ficha del color del acento.
   * Sin ninguno, una barrita del acento.
   */
  image?: Img
  logo?: Img
  icon?: IconToken
}
