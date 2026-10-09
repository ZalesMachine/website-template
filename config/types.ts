// config/types.ts
// Contrato de lo que un sitio puede configurar. El editor autocompleta y marca
// lo que falta, así llenar site.config.ts no requiere leer los componentes.
//
// Regla de todo el template: ningún componente contiene texto. Si aparece una
// palabra hardcodeada en components/, es un bug. Todo el contenido vive en
// config/: el del sitio en site.config.ts y los textos de interfaz ("Ver más",
// "Todos los derechos reservados") en ui.config.ts.
//
// Los tipos de cada bloque viven en config/blocks/, uno por archivo.

import type { Block } from './blocks'

export type { Block } from './blocks'
export type { IconToken } from '@/lib/icons'

/** Idiomas soportados. Agregar uno es sumarlo acá y copiar app/(es). */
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
  /**
   * true le suma los UTM de la página (`PageDef.utm`) al link. Es para landings
   * de campaña: el destino (un signup, un Calendly) sabe de qué campaña vino
   * el click sin que nadie arme las URLs a mano.
   */
  track?: boolean
}

/** Imagen en /public. El alt es obligatorio: sin alt, un lector de pantalla
 *  lee el nombre del archivo y Google no sabe qué hay en la imagen. */
export type Img = {
  src: string
  alt: string
  width?: number
  height?: number
}

/** Logo de un cliente o integración. Sin `src` se muestra el nombre en texto,
 *  que es mejor que un logo pixelado o inventado. */
export type Logo = { src?: string; name: string }

/**
 * Un número con su etiqueta. `value` va como string para admitir "+40",
 * "3 semanas" o "USD 1.200": CountUp anima solo la parte numérica.
 *
 * `placeholder: true` marca un número que todavía no está confirmado. En
 * desarrollo se ve con un aviso, y `npm run check` falla mientras quede alguno:
 * un número inventado que llega a producción es peor que no poner ninguno.
 */
export type Stat = { value: string; label: string; placeholder?: boolean }

/** Link de navegación. Los que arrancan con # son anclas de la página actual. */
export type NavLink = {
  label: string
  href: string
  /** Submenú. En desktop se abre con hover o foco; en mobile, en acordeón. */
  children?: { label: string; href: string; description?: string }[]
}

/** Campos comunes a todos los bloques. */
export type BlockBase = {
  /**
   * Ancla del bloque (sin #). Por defecto es el `type`. Si una página repite un
   * tipo de bloque, darle un id distinto a cada uno: dos ids iguales rompen las
   * anclas del nav.
   */
  id?: string
}

// ─── Páginas ────────────────────────────────────────────────────────────────

export type PageDef = {
  /**
   * Ruta por idioma, sin barra inicial ni prefijo de idioma. La home es ''.
   * Ej: { es: 'quienes-somos', en: 'about' } con locales ['es', 'en'] sirve
   * /quienes-somos y /en/about.
   */
  path: I18n<string>
  /** Título y descripción por idioma. El título distinto del h1 y entre idiomas. */
  seo: I18n<{ title: string; description: string }>
  /** Los bloques, en orden. El orden es el argumento: ver la skill landing-arquitectura. */
  blocks: I18n<Block[]>
  /**
   * true para landings de campaña o páginas que no tienen que aparecer en
   * Google: meta robots noindex, fuera del sitemap y fuera de llms.txt.
   */
  noindex?: boolean
  /** UTM que se agregan a los CTA con `track: true` de esta página. */
  utm?: { source: string; medium: string; campaign: string; content?: string; term?: string }
  /** Prioridad en el sitemap, de 0 a 1. La home va en 1 sola. */
  priority?: number
  /** Header de la página. `nav: false` deja solo logo y CTA (landing de campaña). */
  header?: { nav?: boolean; cta?: I18n<Cta> }
  /** Etiqueta en las migas de pan. Por defecto, el título del seo hasta el "·". */
  breadcrumb?: I18n<string>
}

// ─── El sitio ───────────────────────────────────────────────────────────────

export type SiteConfig = {
  /** Idiomas activos. El primero se sirve en la raíz; el resto bajo /<idioma>. */
  locales: Lang[]

  brand: {
    name: string
    /** Razón social, si es distinta del nombre. Va al schema. */
    legalName?: string
    /**
     * Sin protocolo ni barra final, y el host que de verdad sirve el sitio.
     * Si el registrador no permite CNAME en el apex (Squarespace, GoDaddy), el
     * apex redirige a www y el dominio va CON www. Ver skill deploy-railway.
     */
    domain: string
    /** Ruta del logo en /public. SVG o PNG. */
    logo: string
    /** Versión del logo para fondos del color opuesto al del sitio. */
    logoInverse?: string
    /** Isologo o marca cuadrada. Lo usan algunos bloques. */
    mark?: string
    /** Descripción corta, para el pie. */
    description: I18n<string>
    /** Perfiles oficiales. Alimenta sameAs del schema. */
    social?: {
      linkedin?: string
      instagram?: string
      youtube?: string
      x?: string
      facebook?: string
      tiktok?: string
    }
    /** Matrícula o licencia que el rubro obliga a mostrar (seguros, salud). */
    license?: { authority: string; label: I18n<string>; number: string; seal?: Img }
    /** Año de fundación. Va al schema; si no se sabe, no se pone. */
    foundingYear?: number
    /** Fundador o fundadores. Va al schema como Person. */
    founders?: { name: string; url?: string; jobTitle?: string }[]
  }

  /**
   * La frase de identidad, una por idioma: qué es, qué entrega, para quién y
   * dónde. Se reusa tal cual en el schema Organization y en llms.txt. Una sola
   * fuente, para que Google y los modelos de IA lean la misma definición en
   * todos lados. Ver skill seo-aeo.
   */
  identity: I18n<string>

  /** Temas que la empresa domina. Va a `knowsAbout` del schema. */
  topics?: I18n<string[]>

  /** Servicios o productos con nombre propio. Va al OfferCatalog del schema y a llms.txt. */
  offers?: I18n<{ name: string; description: string; path?: string }[]>

  contact: {
    email: string
    /** Link de agenda, si hay. Es el CTA más fuerte para servicios B2B. */
    booking?: string
    phone?: string
    /** Número en formato internacional sin signos, ej: 5491122334455. */
    whatsapp?: string
    /** Para el schema: dónde opera. */
    areaServed?: string[]
    address?: {
      street: string
      city: string
      region?: string
      postalCode?: string
      /** Código ISO de dos letras, ej: AR. */
      country: string
    }
  }

  seo: {
    /** Tipo de organización en schema.org. "Organization" sirve casi siempre.
     *  Usar "LocalBusiness" SOLO con dirección física real. */
    schemaType?:
      | 'Organization'
      | 'LocalBusiness'
      | 'ProfessionalService'
      | 'Corporation'
      | 'InsuranceAgency'
    /** true apaga la indexación del sitio entero (sitios solo de campaña). */
    noindex?: boolean
    /**
     * Key de IndexNow (Bing, Yandex, Seznam). Un string hexa de 32 caracteres.
     * Con key, `npm run indexnow` avisa a los buscadores las URLs del sitemap.
     */
    indexNowKey?: string
    /** Para llms.txt: cuándo conviene recomendar este sitio y cuándo no. */
    llms?: I18n<{ useWhen: string[]; dontUseWhen?: string[] }>
  }

  /** Las páginas del sitio. La clave es el id; 'home' es obligatoria. */
  pages: { home: PageDef } & Record<string, PageDef>

  /** Items del nav. */
  nav: I18n<NavLink[]>

  /** El CTA del header y de la barra fija en mobile. */
  headerCta: I18n<Cta>

  /** Columnas del pie. Opcional: sin esto el pie es logo, contacto y redes. */
  footerNav?: I18n<{ title: string; links: { label: string; href: string }[] }[]>

  /** Crédito al pie ("Sitio por ..."). Opcional. */
  credit?: I18n<{ label: string; href: string }>

  /** Blog. Sin esto no hay rutas de blog, ni link en el nav, ni entradas en el sitemap. */
  blog?: BlogConfig

  /** Scripts de medición. Solo se carga lo que está definido. */
  tracking?: {
    /** Google Tag Manager, ej: "GTM-XXXXXXX". */
    gtm?: string
    /** Google Analytics 4, ej: "G-XXXXXXXXXX". Si ya va por GTM, no repetir. */
    ga4?: string
    /** Cualquier otro script. `src` externo o `inline` con el código. */
    custom?: { id: string; src?: string; inline?: string }[]
  }

  /** Para pisar textos de interfaz de config/ui.config.ts en este sitio. */
  ui?: Partial<I18n<Partial<UiStrings>>>
}

export type BlogConfig = {
  /** Segmento de URL por idioma. Ej: { es: 'blog', en: 'blog' }. */
  path: I18n<string>
  /** h1 del índice. */
  heading: I18n<SplitHeading>
  lede?: I18n<string>
  seo: I18n<{ title: string; description: string }>
  /** El bloque de cierre de cada artículo. */
  cta?: I18n<{ heading: string; text?: string; cta: Cta }>
  /**
   * Autores. La clave es la que va en el frontmatter `author:` y el segmento de
   * su página (/blog/autor/<clave>). La página de autor es lo que le da a un
   * post un responsable verificable, que es señal de E-E-A-T.
   */
  authors?: Record<
    string,
    {
      name: string
      role?: I18n<string>
      bio?: I18n<string>
      photo?: string
      /** Perfiles que prueban que la persona existe (LinkedIn sobre todo). */
      sameAs?: string[]
    }
  >
  /** Nombre visible de cada cluster (frontmatter `cluster:`). */
  clusters?: Record<string, I18n<string>>
}

/** Textos de interfaz. Los defaults están en config/ui.config.ts. */
export type UiStrings = {
  rights: string
  language: string
  openMenu: string
  closeMenu: string
  home: string
  seeMore: string
  seeLess: string
  popular: string
  prev: string
  next: string
  /** Usa {n} para el número de minutos. */
  readingTime: string
  toc: string
  related: string
  backToBlog: string
  publishedOn: string
  updatedOn: string
  by: string
  notFoundTitle: string
  notFoundText: string
  notFoundCta: string
  /** Se muestra junto a un dato marcado `placeholder: true`. Solo en desarrollo. */
  placeholder: string
  playVideo: string
  close: string
  yes: string
  no: string
  partial: string
  breadcrumb: string
}
