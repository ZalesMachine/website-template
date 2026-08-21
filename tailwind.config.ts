// tailwind.config.ts
// Los colores salen de config/theme.config.ts, no se escriben acá. Así cambiar
// la identidad de un cliente es editar un archivo y no buscar hex por el código.
//
// Tailwind v3 y no v4: v4 todavía tiene fricciones con Turbopack y este template
// existe para armar sitios rápido, no para debuggear el toolchain.

import type { Config } from 'tailwindcss'
import { theme as brand } from './config/theme.config'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './config/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        background: brand.colors.background,
        surface: brand.colors.surface,
        line: brand.colors.border,
        // Los tres acentos, por rol y no por nombre de color.
        primary: { DEFAULT: brand.colors.primary },
        secondary: { DEFAULT: brand.colors.secondary },
        tertiary: { DEFAULT: brand.colors.tertiary },
        danger: { DEFAULT: brand.colors.danger },
      },
      fontFamily: {
        // Las provee next/font en el layout, vía variables CSS.
        sans: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: brand.radius,
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
}

export default config
