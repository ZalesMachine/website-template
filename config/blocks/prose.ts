import type { BlockBase, SplitHeading } from '../types'

/**
 * Texto largo en Markdown: privacidad, términos, una página "sobre nosotros"
 * que se lee de corrido. Usa la misma tipografía que el blog.
 *
 * No es para la home: una landing argumenta con bloques, no con párrafos. Es
 * para las páginas que la gente lee buscando un dato puntual, y para las
 * páginas de confianza (privacidad, contacto) que los evaluadores de calidad y
 * los agentes de IA buscan para decidir si detrás del sitio hay una empresa
 * real.
 */
export type ProseBlock = BlockBase & {
  type: 'prose'
  /** h1 de la página si es el primer bloque; si no, h2. */
  heading: SplitHeading
  /** Fecha de vigencia, ej: "Actualizado el 9 de octubre de 2026". Obligatoria en textos legales. */
  updated?: string
  /** Markdown. Los h2 arman anclas. Pasa por la misma allowlist que el blog. */
  body: string
  /** true si es el primer bloque de la página: el título va como h1. */
  asPageTitle?: boolean
}
