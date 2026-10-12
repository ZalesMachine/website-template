import type { BlockBase, Cta, Img, Logo, SplitHeading, Stat } from '../types'

/**
 * El primer bloque de la página. Lleva el único h1.
 *
 * Tiene un solo trabajo: que en cinco segundos el visitante sepa qué hacés,
 * para quién y qué gana. Lo que lo hace funcionar es un h1 con el resultado
 * (no con el rubro: "Software de gestión" no dice nada, "Sabé qué produjo cada
 * turno" sí) y un CTA que nombra la acción concreta ("Pedir diagnóstico", no
 * "Contactanos").
 *
 * Todo lo demás es opcional y conviene sumarlo de a uno: un hero con eyebrow,
 * dos CTA, nota, números, logos e imagen a la vez no deja ver el titular.
 */
export type HeroBlock = BlockBase & {
  type: 'hero'
  /** Etiqueta chica arriba del h1. Nombra la categoría o el canal de llegada. */
  eyebrow?: string
  /** El único h1 de la página. El destacado va sobre el resultado, no sobre la marca. */
  heading: SplitHeading
  /** Debajo del h1. Dos o tres frases como máximo. Un array son párrafos. */
  sub: string | string[]
  cta: Cta
  /** CTA secundario, opcional. Menos es más acá. */
  ctaSecondary?: Cta
  /**
   * Una línea debajo del botón que saca el último motivo para no hacer click
   * ("Sin tarjeta", "Respondemos en 24 h"). No es otro argumento: ahí el
   * visitante ya decidió y lo que falta es quitarle fricción.
   */
  note?: string
  /**
   * Pruebas duras: números concretos y verificables. Dos o tres. Cuentan desde
   * cero al entrar en pantalla, pero el HTML trae el valor final, así que
   * Google y los asistentes de IA leen el número correcto. Si no hay números,
   * es mejor omitirlo que poner vaguedades.
   */
  proof?: Stat[]
  /**
   * Grilla de logos dentro del hero: los canales, integraciones o sistemas con
   * los que el producto ya trabaja. Va acá cuando ESO es el argumento ("se
   * conecta con lo que ya usás"). Para logos de clientes funciona mejor el
   * bloque `logos` justo debajo.
   */
  channels?: { heading?: string; logos: Logo[] }
  /**
   * Imagen debajo del contenido: una captura real del producto o una foto de
   * la operación. Va como figura y no de fondo a propósito: una foto detrás de
   * un h1 le baja el contraste al titular y es lo más pesado de la página.
   */
  media?: Img
  /**
   * Fondo del hero.
   *  · 'aura' (default): resplandor suave de los acentos. Sirve siempre.
   *  · 'kinetic': malla que se deforma hacia el cursor. Para productos técnicos
   *    o de datos, donde el fondo puede decir "esto reacciona". Se aclara sola
   *    detrás del texto.
   *  · 'none': liso, cuando la imagen o los logos ya cargan el peso visual.
   */
  background?: 'kinetic' | 'trail' | 'aura' | 'none'
  /**
   * Entrada palabra por palabra del h1. Le da tono de lanzamiento; en un rubro
   * sobrio (seguros, salud, legal) conviene dejarlo apagado.
   */
  stagger?: boolean
  /** Soluciones orbitando la marca, a la derecha del texto (desktop). Para sitios con varias ofertas. Con href, cada una lleva a su página. */
  orbit?: { label: string; href?: string }[]
}
