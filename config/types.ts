// config/types.ts
// Contrato de lo que un sitio puede configurar. El editor autocompleta y marca
// lo que falta, así llenar site.config.ts no requiere leer los componentes.
//
// Regla de todo el template: ningún componente contiene texto. Si aparece una
// palabra hardcodeada en components/, es un bug. Todo el contenido vive acá.

/** Idiomas soportados. Ver README para reducir el sitio a uno solo. */
export type Lang = 'en' | 'es'

/** Texto que existe en cada idioma. */
export type I18n<T> = Record<Lang, T>

/**
 * Los tres acentos del sistema. No son "azul, verde, rojo": son roles, y cada
 * proyecto los mapea a sus colores. Mantener roles en vez de nombres de color
 * es lo que permite cambiar la identidad sin tocar un componente.
 *  · primary   → la acción que querés que pase (botones, foco)
 *  · secondary → apoyo, categorías, variedad visual
 *  · tertiary  → dato, evidencia, elementos técnicos
 */
export type AccentRole = 'primary' | 'secondary' | 'tertiary'

/** Un texto donde una parte va destacada con el gradiente de marca. */
export type SplitHeading = {
  /** Texto antes del destacado. Termina con espacio si corresponde. */
  before: string
  /** La parte destacada. */
  highlight: string
  /** Texto después. Opcional. */
  after?: string
}

export type Cta = {
  label: string
  href: string
  /** true abre en pestaña nueva y agrega rel de seguridad. */
  external?: boolean
}

// ─── Secciones ──────────────────────────────────────────────────────────────

export type HeroContent = {
  /** El único h1 de la página. */
  heading: SplitHeading
  /** Debajo del h1. Dos o tres frases como máximo. */
  sub: string
  cta: Cta
  /** CTA secundario, opcional. Menos es más acá. */
  ctaSecondary?: Cta
  /**
   * Pruebas duras, separadas por " · ". Números concretos y verificables.
   * Dos o tres. Si no tenés números, es mejor omitirlo que poner vaguedades.
   */
  proof?: string
  /** Etiqueta chica arriba del h1. Opcional. */
  eyebrow?: string
}

export type LogosContent = {
  /** Título del bloque. Corto. */
  heading: string
  /** Rutas en /public/images/logos/. El alt sale del nombre. */
  logos: { src: string; name: string }[]
  /** Dato de refuerzo, ej: "+50 empresas". Opcional. */
  stat?: string
}

export type ProblemContent = {
  eyebrow: string
  heading: SplitHeading
  /** Una frase que enmarca la lista. Opcional. */
  lede?: string
  /**
   * Los dolores, en las palabras del cliente. No inventar: sacarlos de calls,
   * mails o reviews. Entre cuatro y seis; más de seis diluye.
   */
  items: { label: string; text: string }[]
}

export type DifferentialsContent = {
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Por qué vos y no otro. Cada uno necesita ser algo que un competidor no
   * pueda copiar en una semana, o no es un diferencial.
   */
  items: { title: string; text: string; accent: AccentRole; metric?: string }[]
}

export type SolutionContent = {
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Las capas o etapas de cómo funciona. Tres es el número que se recuerda. */
  layers: { name: string; text: string; accent: AccentRole }[]
  /** El resultado al que llevan las capas. */
  outcome?: string
}

export type ServicesContent = {
  eyebrow: string
  heading: SplitHeading
  lede?: string
  items: { title: string; text: string; bullets?: string[]; accent: AccentRole }[]
}

export type PricingContent = {
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Nota de vigencia. Los precios envejecen: dejar claro desde cuándo. */
  validity?: string
  plans: {
    name: string
    price: string
    /** "por mes", "por proyecto". */
    unit?: string
    text: string
    features: string[]
    cta: Cta
    /** Destaca visualmente este plan. Solo uno. */
    featured?: boolean
    /** Aclaración al pie del plan. */
    note?: string
  }[]
}

export type TestimonialsContent = {
  eyebrow: string
  heading: SplitHeading
  /**
   * Textuales. Un testimonio editado se nota y resta credibilidad. Si podés,
   * que incluyan un número.
   */
  items: {
    quote: string
    name: string
    role: string
    company: string
    /** Ruta en /public/images/. Opcional: sin foto usa iniciales. */
    avatar?: string
  }[]
}

export type FaqContent = {
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /**
   * Las preguntas reales que llegan antes de comprar, incluidas las incómodas.
   * Una FAQ que solo tiene preguntas cómodas no sirve para nada.
   * Se publica como FAQPage en JSON-LD.
   */
  items: { q: string; a: string }[]
}

export type FinalCtaContent = {
  heading: SplitHeading
  sub?: string
  cta: Cta
  note?: string
}

// ─── El sitio ───────────────────────────────────────────────────────────────

export type SectionId =
  | 'hero'
  | 'logos'
  | 'problem'
  | 'differentials'
  | 'solution'
  | 'services'
  | 'pricing'
  | 'testimonials'
  | 'faq'
  | 'finalCta'

export type SiteConfig = {
  /** Idiomas activos. El primero es el default de la raíz. */
  locales: Lang[]

  brand: {
    name: string
    /** Sin protocolo ni barra final. Ej: "www.cliente.com" */
    domain: string
    /** Ruta del logo en /public/images/. SVG o PNG. */
    logo: string
    /** Descripción corta, para el schema Organization. */
    description: I18n<string>
    /** Perfiles oficiales. Alimenta sameAs del schema. */
    social?: { linkedin?: string; instagram?: string; youtube?: string; x?: string }
  }

  contact: {
    email: string
    /** Link de agenda, si hay. Es el CTA más fuerte para servicios B2B. */
    booking?: string
    phone?: string
    /** Para el schema: dónde opera. */
    areaServed?: string
  }

  seo: {
    /** Título por idioma. Distinto del h1 y distinto entre idiomas. */
    title: I18n<string>
    description: I18n<string>
    /** Ruta de la imagen 1200x630 en /public/. */
    ogImage: string
    /** Tipo de organización en schema.org. "Organization" sirve casi siempre.
     *  Usar "LocalBusiness" SOLO con dirección física real. */
    schemaType?: 'Organization' | 'LocalBusiness' | 'ProfessionalService'
  }

  /** Orden de las secciones. Sacar una es borrarla de acá. */
  sections: SectionId[]

  /** Items del nav. Los que arrancan con # son anclas de la home. */
  nav: I18n<{ label: string; href: string }[]>

  /** El CTA del header y de la barra fija en mobile. */
  headerCta: I18n<Cta>

  content: I18n<{
    hero: HeroContent
    logos?: LogosContent
    problem?: ProblemContent
    differentials?: DifferentialsContent
    solution?: SolutionContent
    services?: ServicesContent
    pricing?: PricingContent
    testimonials?: TestimonialsContent
    faq?: FaqContent
    finalCta?: FinalCtaContent
  }>
}
