// components/ui/Icon.tsx
// El componente que pinta un icono a partir de su token. Ver lib/icons.ts.

import { BrandIcon, isBrandIcon } from '@/components/ui/BrandIcons'
import { LUCIDE_ICONS, type IconToken } from '@/lib/icons'

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: IconToken
  size?: number
  className?: string
}) {
  if (isBrandIcon(name)) return <BrandIcon name={name} size={size} className={className} />
  const Glyph = LUCIDE_ICONS[name]
  if (!Glyph) return null
  // aria-hidden siempre: al lado de cada icono hay una etiqueta de texto, así
  // que anunciarlo solo hace que el lector de pantalla repita las cosas.
  return <Glyph size={size} className={className} aria-hidden="true" focusable="false" />
}
