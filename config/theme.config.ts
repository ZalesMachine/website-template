// config/theme.config.ts
// La identidad visual, en un solo lugar. tailwind.config.ts y lib/theme-css.ts
// leen de acá, así que cambiar estos valores repinta el sitio entero sin tocar
// un componente.
//
// Los acentos son ROLES, no colores. Un componente pide "primary" y no sabe si
// eso es lima o naranja:
//  · primary   → la acción que querés que pase. Va en botones y foco.
//  · secondary → apoyo, categorías, variedad.
//  · tertiary  → dato, evidencia, elementos técnicos.
//
// El texto también va por rol (heading, text, muted, faint), nunca "blanco".
// tres sitios de clientes pasaron el template a fondo claro por separado, y los
// tres tuvieron que reemplazar unas noventa clases text-white a mano. Con roles,
// pasar a claro es cambiar `mode` y los valores de abajo.
//
// MODO CLARO, lo que hay que tocar:
//  1. `mode: 'light'` (ajusta opacidades de bordes, auras y sombras)
//  2. background y surface claros; border un gris suave
//  3. heading, text, muted y faint oscuros
//  4. acentos con contraste sobre blanco. Los pastel que funcionan sobre negro
//     son ilegibles sobre blanco: si el primary es claro, definir
//     `primaryStrong` con una versión oscura para botones y texto chico, y
//     chequear 4.5:1 (AA) con el texto que va encima (`onPrimary`).
//  5. el logo: el de fondo oscuro suele tener texto claro y desaparece.
//
// Una paleta clara probada contra todo /catalogo, para partir de ahí:
//   mode: 'light'
//   background '#ffffff'   surface '#f6f7f9'   border '#e4e7ec'   borderStrong '#cfd4dc'
//   heading '#0b1a33'   text 'rgba(11,26,51,0.80)'   muted 'rgba(11,26,51,0.64)'   faint 'rgba(11,26,51,0.48)'
//   primary '#3b82f6'   primaryStrong '#1d4ed8'   onPrimary '#ffffff'
//   secondary '#8b5cf6'   tertiary '#0891b2'   danger '#dc2626'   success '#16a34a'

export const theme = {
  mode: 'dark' as 'dark' | 'light',

  colors: {
    /** Fondo base de la página. */
    background: '#0a0a0a',
    /** Superficie de tarjetas, un paso arriba del fondo. */
    surface: '#141414',
    /** Bordes y divisores. */
    border: '#262626',
    /** Borde al pasar el mouse o en foco. */
    borderStrong: '#3a3a3a',

    /** Títulos. */
    heading: '#ffffff',
    /** Texto de párrafo. */
    text: 'rgba(255,255,255,0.78)',
    /** Texto secundario. Tiene que pasar contraste AA sobre `background`. */
    muted: 'rgba(255,255,255,0.62)',
    /** Texto de menor jerarquía: etiquetas, notas al pie. */
    faint: 'rgba(255,255,255,0.42)',

    /** Los tres roles de acento. */
    primary: '#E9FFB9',
    secondary: '#D9ADFF',
    tertiary: '#70B5FF',
    /**
     * Versión del primary para fondos de botón y texto chico cuando el primary
     * no llega a 4.5:1. Opcional: sin definirlo se usa `primary`.
     */
    primaryStrong: undefined as string | undefined,
    /** Texto sobre un botón primary. */
    onPrimary: '#0a0a0a',

    /** Solo para señalar problemas. Nunca decorativo: si el rojo aparece en
     *  cualquier parte, deja de significar "esto está mal". */
    danger: '#f87171',
    /** Solo para señalar que algo funciona (checks de comparación, "en vivo"). */
    success: '#4ade80',
  },

  /**
   * Estilo del botón principal. 'flat' es el relleno de color; 'metal' es el
   * aro de metal líquido teñido con el primary (WebGL, components/ui/
   * LiquidMetalButton.tsx), en los botones sólidos y en el CTA del header.
   * Metal pesa más y llama más la atención: usarlo cuando la marca es premium
   * y lo pide, no en un rubro sobrio.
   */
  buttons: 'flat' as 'flat' | 'metal',

  /** Radio de las tarjetas. Un solo valor mantiene la coherencia. */
  radius: '0.875rem',
}

/**
 * Clases de Tailwind por rol, para no repartir condicionales por el código.
 *
 * El `glow` usa una variable CSS y no un rgba literal a propósito: con el valor
 * escrito acá, cambiar el acento en `colors` dejaba el resplandor del color
 * viejo, y la parametrización se rompía en silencio. Las variables las genera
 * lib/theme-css.ts a partir de `colors`, así que siempre coinciden.
 */
export const accentClass = {
  primary: {
    text: 'text-primary-strong',
    border: 'border-primary',
    bg: 'bg-primary-strong',
    bgSoft: 'bg-primary/10',
    borderSoft: 'border-primary/40',
    dot: 'bg-primary',
    glow: 'shadow-[0_0_28px_var(--accent-primary-22)]',
  },
  secondary: {
    text: 'text-secondary',
    border: 'border-secondary',
    bg: 'bg-secondary',
    bgSoft: 'bg-secondary/10',
    borderSoft: 'border-secondary/40',
    dot: 'bg-secondary',
    glow: 'shadow-[0_0_28px_var(--accent-secondary-22)]',
  },
  tertiary: {
    text: 'text-tertiary',
    border: 'border-tertiary',
    bg: 'bg-tertiary',
    bgSoft: 'bg-tertiary/10',
    borderSoft: 'border-tertiary/40',
    dot: 'bg-tertiary',
    glow: 'shadow-[0_0_28px_var(--accent-tertiary-22)]',
  },
} as const
