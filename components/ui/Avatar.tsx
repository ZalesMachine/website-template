// components/ui/Avatar.tsx
// La cara de una persona: su foto, o sus iniciales si no hay foto.
//
// Las iniciales y no un icono de persona genérico: un avatar vacío repetido en
// cada tarjeta se lee como "esto está sin terminar", y las iniciales al menos
// son información real. Nunca una foto de stock: si alguien reconoce la imagen
// de banco, se cae la credibilidad de toda la página.
//
// alt vacío a propósito: el nombre va siempre escrito al lado, así que
// describir la foto hace que un lector de pantalla lo diga dos veces.

import Image from 'next/image'

/** Iniciales de un nombre. Dos como máximo: tres ya no se leen de un vistazo. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

const SIZES = {
  sm: 'h-9 w-9 text-[12px]',
  md: 'h-12 w-12 text-[13px]',
} as const

export function Avatar({
  name,
  photo,
  size = 'md',
  className = '',
}: {
  name: string
  /** Ruta en /public. */
  photo?: string
  size?: keyof typeof SIZES
  className?: string
}) {
  const box = `${SIZES[size]} shrink-0 rounded-full ${className}`
  if (photo) {
    return (
      <Image
        src={photo}
        alt=""
        width={96}
        height={96}
        unoptimized
        className={`${box} border-2 border-background object-cover shadow-card`}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className={`${box} grid place-items-center bg-primary-strong font-bold text-on-primary`}
    >
      {initials(name)}
    </span>
  )
}
