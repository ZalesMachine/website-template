// components/layout/BaseHtml.tsx
// El <html> del sitio, compartido por todos los idiomas.
//
// Hay un root layout por idioma y no uno solo con un prop, porque el atributo
// lang del <html> tiene que ser correcto: es lo que usan los lectores de
// pantalla para elegir la voz y lo que le confirma a Google en qué idioma está
// la página. Un solo layout obligaría a un lang fijo o a hacks del lado del
// cliente que los crawlers no ven.
//
// Header y pie NO van acá: los pone cada página (components/layout/Shell.tsx),
// porque una landing de campaña lleva un header sin nav y el layout no sabe en
// qué página está.

import type { ReactNode } from 'react'
import { Analytics } from '@/components/layout/Analytics'
import { fontClasses } from '@/lib/fonts'
import type { Lang } from '@/lib/i18n'
import { themeCssVars } from '@/lib/theme-css'
import '@/app/globals.css'
import '@/app/styles/motion.css'
import '@/app/styles/blog.css'
import '@/app/styles/pulse.css'
import '@/app/styles/logos-cases.css'
import '@/app/styles/zm.css'
import '@/app/styles/effects.css'

export function BaseHtml({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={fontClasses}>
      <head>
        {/* Las variables de color, desde theme.config.ts. Van acá y no en un
            archivo CSS para que exista un solo lugar de verdad. */}
        <style dangerouslySetInnerHTML={{ __html: themeCssVars() }} />
      </head>
      <body className="bg-background font-sans text-body antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
