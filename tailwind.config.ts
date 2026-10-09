// tailwind.config.ts
// Los colores salen de config/theme.config.ts, no se escriben acá. Así cambiar
// la identidad de un cliente es editar un archivo y no buscar hex por el código.
//
// Tailwind v3 y no v4: v4 todavía tiene fricciones con Turbopack y este template
// existe para armar sitios rápido, no para debuggear el toolchain.
//
// Clases de color que existen, todas por rol:
//   fondos     bg-background · bg-surface
//   bordes     border-line · border-line-strong
//   texto      text-heading · text-body · text-muted · text-faint
//   acentos    primary (y primary-strong) · secondary · tertiary
//   estados    danger · success (solo para eso, nunca decorativos)
// `npm run check` falla si un componente usa text-white, bg-black o un hex.

import type { Config } from 'tailwindcss'
import { theme as brand } from './config/theme.config'

const c = brand.colors

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './config/**/*.{js,ts}',
    './lib/**/*.{js,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: c.background,
        surface: c.surface,
        line: { DEFAULT: c.border, strong: c.borderStrong },
        heading: c.heading,
        body: c.text,
        muted: c.muted,
        faint: c.faint,
        'on-primary': c.onPrimary,
        // Los tres acentos, por rol y no por nombre de color.
        primary: { DEFAULT: c.primary, strong: c.primaryStrong ?? c.primary },
        secondary: { DEFAULT: c.secondary },
        tertiary: { DEFAULT: c.tertiary },
        danger: { DEFAULT: c.danger },
        success: { DEFAULT: c.success },
      },
      fontFamily: {
        // Las provee next/font en el layout, vía variables CSS (lib/fonts.ts).
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body, var(--font-display))', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono, var(--font-body, var(--font-display)))', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: brand.radius,
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
}

export default config
