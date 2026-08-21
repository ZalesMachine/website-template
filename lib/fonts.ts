// lib/fonts.ts
// Las tipografías del sitio.
//
// Esto no sale de theme.config.ts por una limitación real: next/font necesita
// imports estáticos para poder descargar y auto-hospedar las fuentes en build
// time. Un import dinámico desde un objeto de configuración rompe eso y las
// fuentes pasarían a cargarse desde Google en runtime, que suma una conexión
// externa y empeora el LCP.
//
// PARA CAMBIAR LA TIPOGRAFÍA DE UN CLIENTE: se editan los dos imports de acá y
// nada más. Los componentes usan font-sans y font-mono, que Tailwind mapea a
// estas variables.
//
// El par de dos fuentes es a propósito: una con carácter para display y cuerpo,
// y una mono para etiquetas, números y elementos técnicos. La mono es lo que le
// da personalidad al sistema sin gastar legibilidad en los párrafos.

import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'

export const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

/** Clases a poner en <html>. */
export const fontClasses = `${display.variable} ${mono.variable}`
