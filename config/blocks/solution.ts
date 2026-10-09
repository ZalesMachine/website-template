import type { AccentRole, BlockBase, IconToken, Logo, SplitHeading } from '../types'

/**
 * Demo guionada de producto: una conversación (o un intercambio cualquiera)
 * que entra turno por turno, un estado de "procesando", y lo que el producto
 * devuelve. Se reproduce una vez al entrar en pantalla y queda en el estado
 * final, que es el que mejor explica el producto.
 *
 * Todo el texto sale de acá. Escribirla con frases reales del rubro: una demo
 * con "Lorem" o con diálogo de folleto se nota en un segundo.
 */
export type ConversationDemoContent = {
  /** Título de la barra de ventana ("Llamada · Turno noche"). */
  caption: string
  /**
   * Los turnos, en orden. `side: 'right'` es el lado del producto o de tu
   * cliente (va en el color de marca); 'left', la otra parte. `avatar` es una
   * ruta en /public: con foto se lee como personas reales, sin foto como chat.
   */
  turns: { speaker: string; text: string; side: 'left' | 'right'; avatar?: string }[]
  /** Etiqueta del estado intermedio ("Analizando…"). Sin ella no hay pausa. */
  analyzingLabel?: string
  /**
   * Lo que el producto detecta. `ok: false` es lo que se perdió, y suele ser
   * lo más valioso de mostrar: es lo que el visitante no ve hoy.
   */
  findings?: { label: string; ok: boolean }[]
}

/**
 * Cómo funciona.
 *
 * El objetivo es que el visitante lo pueda repetir en la reunión interna donde
 * deciden. Por eso tres pasos y no cinco: tres se recuerdan, cinco no.
 *
 * Variantes:
 *  · 'layers' (default): tres capas que bajan con un haz a un resultado común.
 *    Para servicios donde lo que importa es que las partes se potencian.
 *  · 'stepper': línea de tiempo numerada al lado de una demo animada del
 *    producto. Para software, cuando mostrarlo funcionando convence más que
 *    describirlo.
 *  · 'hub': diagrama de lo que entra, el centro (tu marca) y lo que sale. Para
 *    productos que conectan muchas fuentes y devuelven algo resuelto. Explica
 *    QUÉ hace en una imagen; los pasos quedan abajo para quien quiere el
 *    detalle.
 */
export type SolutionBlock = BlockBase & {
  type: 'solution'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  variant?: 'layers' | 'stepper' | 'hub'
  /** Las capas o etapas. Tres es el número que se recuerda. */
  layers: {
    name: string
    text: string
    /** Sin definir, se alternan los tres acentos. */
    accent?: AccentRole
    /**
     * Solo en 'stepper': dibujo abstracto del mecanismo debajo del paso (una
     * onda, una grilla de criterios, una curva que sube). Sin texto adentro a
     * propósito: una captura falsa es una promesa que la demo después tiene
     * que cumplir.
     */
    visual?: 'waveform' | 'criteria' | 'progress'
  }[]
  /**
   * El resultado al que llevan las capas. Una frase con un número si se puede.
   * Como SplitHeading lleva destacado.
   */
  outcome?: string | SplitHeading
  /** Etiqueta chica al lado del punto "en vivo", arriba del resultado ('stepper' y 'hub'). */
  outcomeLabel?: string
  /** Solo en 'stepper': la demo del panel. Sin ella la línea de tiempo va sola. */
  demo?: ConversationDemoContent
  /** Solo en 'hub': el diagrama. */
  hub?: {
    /** Lo que entra. Con logo si existe; sin logo se muestra el nombre. Hasta seis. */
    inputs: Logo[]
    /**
     * El centro. Va el logo de la marca (brand.logoInverse sobre el acento, o
     * brand.mark sobre la superficie); `label` es su texto alternativo y `sub`
     * la línea de abajo. Sin `label` se usa el nombre de la marca.
     */
    center?: { label?: string; sub?: string }
    /**
     * Lo que sale, ya resuelto. Con icono: cuatro cajas de texto seguidas sin
     * nada que las distinga se leen como lista y no como cosas que el sistema
     * hace por vos. Hasta seis.
     */
    outputs: { label: string; icon?: IconToken }[]
    /**
     * Una fila extra debajo de las salidas (los proveedores con los que sale lo
     * resuelto, por ejemplo). Va acá y no en el hero cuando refuerza una salida
     * concreta.
     */
    row?: { label: string; items: Logo[] }
  }
}
