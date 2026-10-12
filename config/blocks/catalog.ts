import type { AccentRole, BlockBase, Cta, IconToken, Img, Logo, SplitHeading } from '../types'

/**
 * Una colección (líneas, divisiones, productos, industrias) en dos formas que
 * leen el MISMO array:
 *  · 'cards' → el índice: tarjetas que llevan al ancla de cada item.
 *  · 'full'  → el detalle: cada item desplegado, con su texto, sus
 *    características con icono y las marcas con las que opera.
 *
 * Por qué un solo tipo para las dos: cuando el índice de la home y la página
 * de detalle se escriben por separado, el nombre o el resumen de un item
 * quedan distintos entre las dos y nadie se da cuenta hasta que lo señala un
 * cliente. Se copia el mismo `items` en los dos bloques (o se importa de una
 * constante) y cambia solo `variant`.
 *
 * Por qué anclas y no una página por item: varias páginas de pocos párrafos
 * compiten entre ellas por la misma búsqueda y rankean peor que una sola
 * página sólida.
 *
 * Qué evitar: más de ocho items (el índice deja de ser un índice) y
 * resúmenes que repiten el nombre con otras palabras.
 */
export type CatalogBlock = BlockBase & {
  type: 'catalog'
  variant?: 'cards' | 'full'
  /** Variante cards: un haz de luz que recorre el borde de cada tarjeta. Para el bloque que reparte a cada visitante a su solución. */
  beam?: boolean
  eyebrow: string
  heading: SplitHeading
  lede?: string
  items: CatalogItem[]
  /**
   * 'cards': ruta de la página que tiene el 'full' (ej: "/divisiones"). Las
   * tarjetas llevan a `${detailPath}#${slug}`. Sin esto, al ancla en la misma
   * página.
   */
  detailPath?: string
  /** 'cards': texto del link de cada tarjeta (ej: "Ver la línea"). */
  moreLabel?: string
  /** Etiqueta chica sobre el nombre cuando el item no tiene logo (ej: "División"). */
  kicker?: string
  /** 'full': título de la lista de características (ej: "Coberturas"). */
  featuresLabel?: string
  /** 'full': título de las marcas (ej: "Compañías con las que trabajamos"). */
  partnersLabel?: string
  /** 'full': nombre de la navegación por anclas, para lectores de pantalla. Default: el título. */
  navLabel?: string
  /** 'full': el botón de cada item (ej: "Pedí tu cotización" a #contacto). */
  detailCta?: Cta
}

export type CatalogItem = {
  /** Ancla del item. Sin barras ni #. Única en la página. */
  slug: string
  /** Destino de la tarjeta en la variante `cards`. Por defecto, detailPath + #slug. Sirve para que el índice lleve a páginas propias. */
  href?: string
  /** Nombre, el que va en la tarjeta y como título del detalle. */
  name: string
  /** Nombre corto para las pastillas de navegación. Default: `name`. */
  short?: string
  /** Una línea: lo que hace. */
  summary: string
  accent: AccentRole
  icon?: IconToken
  /** Logo de la marca propia del item, si tiene. Reemplaza al icono. */
  logo?: Img
  /** Dato duro del item (ej: "+120 máquinas conectadas"). */
  metric?: string
  /** Párrafos del detalle. */
  body?: string[]
  /** Imagen del detalle. Foto real o ilustración propia. */
  image?: Img
  /** Características concretas, cada una con su icono. */
  features?: { label: string; icon: IconToken }[]
  /** Marcas con las que opera (proveedores, compañías, integraciones). */
  partners?: Logo[]
}
