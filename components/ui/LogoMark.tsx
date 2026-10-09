// components/ui/LogoMark.tsx
// Un logo de cliente o integración, con su respaldo en texto.
//
// Sin `src` se muestra el nombre: un nombre legible es mejor que el icono de
// imagen rota o que un logo inventado.
//
// En gris y atenuado, a color al pasar el mouse. No es un efecto: doce logos a
// todo color compiten entre sí y con el texto, y el ojo no sabe dónde ir; en
// gris se leen como un conjunto, que es lo que son. Además resuelve los dos
// modos: un logo pensado para fondo blanco, en gris al 60%, no grita sobre
// negro. El hover toma el del ancestro `group/logo` si lo hay, así la tarjeta
// entera dispara el color y no solo el pixel exacto del logo.
//
// `decorative` es para las repeticiones de un carrusel: sin alt y fuera del
// árbol de accesibilidad, o un lector de pantalla lee la lista seis veces.

import Image from 'next/image'
import type { Logo } from '@/config/types'

export function LogoMark({
  logo,
  decorative = false,
  imgClassName = 'max-h-10 w-auto max-w-full',
  textClassName = 'text-[15px]',
  width = 200,
  height = 64,
  tone = 'muted',
}: {
  logo: Logo
  decorative?: boolean
  /** Tamaño del logo. Limitar por ancho Y por alto: con solo el alto, un logo
   *  cuadrado queda tres veces más chico que un wordmark apaisado. */
  imgClassName?: string
  textClassName?: string
  width?: number
  height?: number
  /** 'color' para logos que tienen que verse siempre a color (una marca propia). */
  tone?: 'muted' | 'color'
}) {
  const toneClass =
    tone === 'muted'
      ? 'opacity-60 grayscale transition-[filter,opacity] duration-300 hover:opacity-100 hover:grayscale-0 group-hover/logo:opacity-100 group-hover/logo:grayscale-0'
      : ''

  if (logo.src) {
    return (
      <Image
        src={logo.src}
        alt={decorative ? '' : logo.name}
        aria-hidden={decorative || undefined}
        width={width}
        height={height}
        unoptimized
        className={`object-contain ${imgClassName} ${toneClass}`}
      />
    )
  }

  return (
    <span
      aria-hidden={decorative || undefined}
      className={`min-w-0 text-center font-display font-semibold leading-tight transition-colors duration-300 ${
        tone === 'muted' ? 'text-faint hover:text-heading group-hover/logo:text-heading' : 'text-heading'
      } ${textClassName}`}
    >
      {logo.name}
    </span>
  )
}
