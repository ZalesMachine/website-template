// components/ui/BrandIcons.tsx
// Iconos dibujados para el sitio, en duotono.
//
// Por qué existen: los iconos de librería resuelven "una llave inglesa", no "el
// servicio específico de este cliente". Puestos de a ocho en una grilla se leen
// como plantilla. Un icono dibujado representa literalmente el concepto (en
// un sitio de seguros, "siniestros" es un auto con un triángulo de alerta, no un
// escudo con un signo de exclamación).
//
// Sistema, y respetarlo es lo que hace que veinte iconos se lean como un set:
//  · grilla de 24, trazo 1.7, uniones y extremos redondeados
//  · `lines`: el dibujo, en trazo
//  · `fill`: una silueta cerrada de la forma principal, dibujada aparte (NO el
//    trazo rellenado), que va al 18% del color. Más alto compite con el trazo,
//    más bajo no se ve. Es la diferencia entre un icono de línea genérico y uno
//    que parece diseñado.
//
// El color sale de currentColor, así que se controla con las clases de texto
// del acento como cualquier otro elemento.
//
// Los cuatro de abajo son ejemplos. Para un cliente se agregan los suyos con la
// skill `iconos`, y el config los pide por nombre igual que a los de lucide.

import type { ReactNode } from 'react'

export const BRAND_ICONS = {
  'brand-report': {
    lines: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2.4" />
        <path d="M3 9.5h18" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M8.5 14.5l2 2 4.5-4.8" />
      </>
    ),
    fill: <rect x="3" y="5" width="18" height="16" rx="2.4" />,
  },
  'brand-support': {
    lines: (
      <>
        <circle cx="12" cy="8" r="3.4" />
        <path d="M5.5 20.5c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6" />
        <path d="M3.5 10.5V9a8.5 8.5 0 0 1 17 0v1.5" />
      </>
    ),
    fill: (
      <>
        <circle cx="12" cy="8" r="3.4" />
        <path d="M5.5 20.5c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6z" />
      </>
    ),
  },
  'brand-chat': {
    lines: (
      <>
        <path d="M3.2 20.8l1.3-4.2A8.6 8.6 0 1 1 7.9 19.6L3.2 20.8z" />
        <path d="M8.5 10.5h7" />
        <path d="M8.5 13.5h4.5" />
      </>
    ),
    fill: <path d="M3.2 20.8l1.3-4.2A8.6 8.6 0 1 1 7.9 19.6L3.2 20.8z" />,
  },
  'brand-growth': {
    lines: (
      <>
        <rect x="2.5" y="7.5" width="19" height="12.5" rx="2.2" />
        <path d="M9 7.5V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6v1.9" />
        <path d="M7.5 16l3-3 2.2 2.2L17 11" />
      </>
    ),
    fill: <rect x="2.5" y="7.5" width="19" height="12.5" rx="2.2" />,
  },
} satisfies Record<string, { lines: ReactNode; fill: ReactNode }>

export type BrandIconToken = keyof typeof BRAND_ICONS

export function isBrandIcon(name: string): name is BrandIconToken {
  return name in BRAND_ICONS
}

export function BrandIcon({
  name,
  size = 20,
  className,
}: {
  name: BrandIconToken
  size?: number
  className?: string
}) {
  const icon = BRAND_ICONS[name]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor" opacity={0.18}>
        {icon.fill}
      </g>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon.lines}
      </g>
    </svg>
  )
}
