import type { BlockBase, IconToken, SplitHeading } from '../types'

/**
 * Los dolores del cliente, antes de la solución.
 *
 * Funciona cuando el visitante lee una tarjeta y piensa "esto me pasa a mí".
 * Para eso los dolores tienen que estar en sus palabras, sacadas de calls,
 * mails o reviews reales. Un dolor escrito por marketing suena a marketing y
 * nadie se reconoce.
 *
 * Variantes:
 *  · 'grid' (default): tarjetas iguales con LED rojo y un barrido de
 *    diagnóstico. Para dolores del mismo peso, o para opciones entre las que el
 *    visitante elige ("contratar, tercerizar, hacerlo solo").
 *  · 'bento': anchos distintos y el título en una cápsula con icono. Para
 *    cuando hay un dolor que pesa más que el resto: va primero y se lleva el
 *    espacio.
 */
export type ProblemBlock = BlockBase & {
  type: 'problem'
  eyebrow: string
  heading: SplitHeading
  /** Una frase que enmarca la lista. Opcional. */
  lede?: string
  /**
   * Los dolores. Entre tres y seis; más de seis diluye. El orden importa: el
   * primero es el que más duele.
   */
  items: {
    /** El dolor en pocas palabras. En 'bento' es el título de la tarjeta. */
    label: string
    text: string
    /** Icono elegido por lo que dice la frase, no para decorar. */
    icon?: IconToken
    /**
     * El dato duro al pie de la tarjeta: el costo, el tiempo perdido ("USD 15K
     * el primer año", "te enterás en el mes tres"). Remata sin meterlo adentro
     * del párrafo.
     */
    detail?: string
  }[]
  /** Layout. Ver arriba. Default 'grid'. */
  variant?: 'grid' | 'bento'
  /**
   * 'sonar': campo de puntos con ondas detrás de la sección. Tiene sentido
   * cuando el titular habla de no ver ("operando a ciegas", "nadie lo está
   * mirando"): el fondo argumenta lo mismo que el texto. Default 'none'.
   */
  background?: 'sonar' | 'fluid' | 'wave' | 'spotlight' | 'none'
  /**
   * El veredicto, debajo de las tarjetas: la bisagra hacia la solución. El
   * destacado es la primera vez que aparece la respuesta ("Las tres empiezan
   * de cero. Nosotros ya lo tenemos armado.").
   */
  verdict?: SplitHeading
}
