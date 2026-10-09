// lib/fonts.ts
// Las tipografías del sitio.
//
// Esto no sale de theme.config.ts por una limitación real: next/font necesita
// imports estáticos para descargar y auto-hospedar las fuentes en build time. Un
// import dinámico desde un objeto de configuración rompe eso y las fuentes
// pasarían a cargarse desde Google en runtime, que suma una conexión externa y
// empeora el LCP.
//
// Tres roles, que los componentes piden por nombre y nunca por fuente:
//  · display → títulos (font-display)
//  · body    → párrafos (font-sans, el default)
//  · mono    → etiquetas, números, elementos técnicos (font-mono)
//
// PARA CAMBIAR LA TIPOGRAFÍA DE UN CLIENTE se editan los imports de acá y nada
// más. Si display y body son la misma fuente, se exporta la misma instancia dos
// veces (como ahora) y se descarga una sola vez. Si la marca no usa mono,
// `mono = body` y las etiquetas toman la fuente del cuerpo.
//
// FUENTE PROPIA (no está en Google): next/font/local con el archivo en
// lib/fonts/. Ejemplo de un cliente con una variable:
//
//   import localFont from 'next/font/local'
//   export const display = localFont({
//     src: './fonts/Baloo2-Variable.ttf',
//     weight: '400 800',   // el rango que declara el archivo
//     variable: '--font-display',
//     display: 'swap',
//   })
//
// Si body es una fuente distinta de display, darle `variable: '--font-body'`:
// tailwind.config.ts usa --font-body y, si no existe, cae en --font-display.

import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const display = spaceGrotesk
export const body = spaceGrotesk

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

/** Clases a poner en <html>. Set para no repetir la variable si display = body. */
export const fontClasses = [...new Set([display.variable, body.variable, mono.variable])].join(' ')

