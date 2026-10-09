import type { BlockBase, Cta, IconToken, SplitHeading } from '../types'

/** Un item de la lista de un plan. Como string lleva el tilde; con icono, el icono. */
export type PricingFeature = string | { text: string; icon?: IconToken }

/**
 * Un plan. Hay dos formas de escribir el precio, y se puede mezclar:
 *  · `price` como texto ("USD 890", "Desde USD 400"): simple, sin conmutador.
 *  · `monthly` / `yearly` como números + `currency`: el precio anima al tocar
 *    el conmutador del bloque (`billing`).
 * Para un plan que se cotiza, `custom` ("A medida") gana sobre los otros dos.
 */
export type PricingPlan = {
  name: string
  /** Una frase: para quién es este plan, no qué trae. */
  text: string
  /** Precio fijo como texto. Es la forma simple y la de los configs viejos. */
  price?: string
  /** Precio con conmutador mensual. Número sin formato: 890, no "890". */
  monthly?: number
  /**
   * Precio con conmutador anual. Si es el mensual con descuento o el total del
   * año lo dice `billing.unitYearly`: que no haya que adivinarlo.
   */
  yearly?: number
  /** Lo que va delante del número: "USD", "$", "€". Sin esto, nada. */
  currency?: string
  /** Texto fijo para planes sin precio de lista ("A medida"). Gana sobre el resto. */
  custom?: string
  /** "por mes", "por proyecto". Con `billing`, lo pisan sus unidades. */
  unit?: string
  features: PricingFeature[]
  /**
   * El bloque "incluye todo lo del plan anterior, más:". Evita repetir cinco
   * items en cada plan, que es lo que hace ilegible una tabla de precios.
   */
  includes?: { title: string; items: string[] }
  cta: Cta
  /** Destaca visualmente este plan, con la insignia de `ui.popular`. Solo uno. */
  featured?: boolean
  /** Aclaración al pie del plan. */
  note?: string
  /**
   * true = el precio todavía no está confirmado. Se ve atenuado, con aviso en
   * desarrollo, y `npm run check` falla mientras quede alguno.
   */
  placeholder?: boolean
  /**
   * Sello de garantía dentro de la tarjeta, que lleva al bloque que la explica
   * (`href: '#garantia'`). Una línea corta: el detalle va en ese bloque.
   */
  guarantee?: { label: string; href: string }
}

/**
 * Precios visibles.
 *
 * Publicarlos filtra: el que no puede pagarlo se va antes de ocupar una
 * reunión, y el que sí puede llega a la call sabiendo el número, así que la
 * conversación empieza en el valor. Si el precio es variable va un rango o un
 * "desde"; "consultar" es lo único a evitar, porque comunica que el precio
 * depende de quién pregunta.
 *
 * Lo que hace funcionar la grilla: un plan destacado (el que querés vender),
 * planes que se diferencian por para quién son y no por cuántas cosas traen,
 * y `includes` en vez de repetir la lista del plan anterior.
 */
export type PricingBlock = BlockBase & {
  type: 'pricing'
  eyebrow: string
  heading: SplitHeading
  lede?: string
  /** Nota de vigencia. Los precios envejecen: dejar claro desde cuándo. */
  validity?: string
  /**
   * Conmutador mensual / anual. Omitirlo lo apaga y se muestra el mensual (o
   * `price`), que es lo correcto mientras no haya descuento anual definido.
   */
  billing?: {
    monthly: string
    yearly: string
    /** Insignia al lado de "anual" ("2 meses gratis"). */
    savingLabel?: string
    /** Sufijo del precio en cada modo ("por mes", "por mes, pago anual"). */
    unitMonthly?: string
    unitYearly?: string
    /** Nombre del conmutador para lectores de pantalla ("Período de facturación"). */
    label?: string
  }
  plans: PricingPlan[]
}
