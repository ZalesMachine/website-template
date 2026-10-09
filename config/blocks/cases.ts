import type { AccentRole, BlockBase, Cta, Logo, SplitHeading, Stat } from '../types'

/**
 * Casos con resultado, no con adjetivos.
 *
 * Cuándo usarlo: cuando hay casos con un número que cambió. Va después de los
 * testimonios o en su lugar: un testimonio dice que el producto gusta, un caso
 * dice QUÉ cambió, y no son lo mismo.
 *
 * Qué lo hace funcionar: el resultado primero y corto ("7 veces menos"), y
 * pegado a él de qué ("tiempo de cierre mensual"). Juntos son la frase entera.
 * El texto cuenta el antes y el cómo en dos o tres líneas.
 *
 * Qué evitar: casos sin número (son anécdotas, y por eso `outcome` es
 * obligatorio) y resultados que el cliente no aprobó publicar.
 */
export type CasesBlock = BlockBase & {
  type: 'cases'
  /**
   * · 'grid' (default) → tres columnas quietas. Para tres a seis casos.
   * · 'carousel' → cinta que corre sola en desktop y, en mobile, un carrusel
   *   nativo que se desliza tarjeta por tarjeta. Para muchos casos, donde lo
   *   que convence es la cantidad.
   */
  variant?: 'grid' | 'carousel'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  items: CaseItem[]
  /** Texto del link de cada tarjeta a su caso completo (ej: "Ver el caso"). */
  caseLabel?: string
  /** Link a la página con todos los casos, debajo del encabezado. */
  allCases?: Cta
}

export type CaseItem = {
  /** El resultado, corto y con número. Es lo primero que se lee. */
  outcome: string
  /** De qué es el resultado. Va en la burbuja pegada al número. */
  title: string
  text: string
  accent: AccentRole
  /** La empresa, cuando el caso la nombra. */
  company?: string
  /** Logo de la empresa. Sin `src`, el nombre en texto. */
  logo?: Logo
  /** Rubro o etiqueta corta, arriba a la derecha (ej: "Metalúrgica"). */
  tag?: string
  /** Números de apoyo, dos como máximo. Más compiten con el `outcome`. */
  kpis?: Stat[]
  /** Quién lo cuenta del lado del cliente. Sin foto, iniciales. */
  person?: { name: string; role?: string; photo?: string }
  /** Página del caso completo. Con `caseLabel`, la tarjeta muestra el link. */
  href?: string
}
