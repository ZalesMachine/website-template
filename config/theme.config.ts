// config/theme.config.ts
// La identidad visual, en un solo lugar. tailwind.config.ts lee de acá, así que
// cambiar estos valores repinta el sitio entero sin tocar un componente.
//
// Los acentos son ROLES, no colores. Un componente pide "primary" y no sabe si
// eso es lima o naranja. Por eso se puede cambiar la marca sin reescribir nada:
//  · primary   → la acción que querés que pase. Va en botones y foco.
//  · secondary → apoyo, categorías, variedad.
//  · tertiary  → dato, evidencia, elementos técnicos.
//
// Sobre el modo oscuro: el template arranca oscuro porque para una landing de
// servicios funciona bien y es más fácil de hacer memorable. Para pasarlo a
// claro alcanza con invertir `background` y `text`, y bajar la luminosidad de
// los acentos para que tengan contraste sobre fondo claro (los acentos pastel
// que funcionan sobre negro son ilegibles sobre blanco).

export const theme = {
  colors: {
    /** Fondo base de la página. */
    background: '#0a0a0a',
    /** Superficie de tarjetas, un paso arriba del fondo. */
    surface: '#141414',
    /** Bordes y divisores. */
    border: '#262626',
    /** Texto principal. */
    text: '#ffffff',
    /** Texto secundario. Tiene que pasar contraste AA sobre `background`. */
    muted: 'rgba(255,255,255,0.62)',
    /** Texto de menor jerarquía: etiquetas, notas al pie. */
    faint: 'rgba(255,255,255,0.40)',

    /** Los tres roles de acento. */
    primary: '#E9FFB9',
    secondary: '#D9ADFF',
    tertiary: '#70B5FF',

    /** Solo para señalar problemas. Nunca decorativo: si el rojo aparece en
     *  cualquier parte, deja de significar "esto está mal". */
    danger: '#f87171',
  },

  /**
   * Tipografías de Google Fonts. `display` carga el peso completo; `mono` se usa
   * para etiquetas, números y elementos técnicos, y es lo que le da carácter al
   * sistema sin gastar el presupuesto de atención en el cuerpo de texto.
   */
  fonts: {
    display: 'Space_Grotesk',
    mono: 'JetBrains_Mono',
  },

  /** Radio de las tarjetas. Un solo valor mantiene la coherencia. */
  radius: '0.875rem',
} as const

/** Mapea un rol de acento a su valor. Lo usan los componentes. */
export const accent = {
  primary: theme.colors.primary,
  secondary: theme.colors.secondary,
  tertiary: theme.colors.tertiary,
} as const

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
    text: 'text-primary',
    border: 'border-primary',
    bg: 'bg-primary',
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
