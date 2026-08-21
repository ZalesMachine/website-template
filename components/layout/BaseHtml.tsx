// components/layout/BaseHtml.tsx
// El <html> del sitio, compartido por los dos idiomas.
//
// Hay dos root layouts (uno por idioma) y no uno solo con un prop, porque el
// atributo lang del <html> tiene que ser correcto por idioma: es lo que usan los
// lectores de pantalla para elegir la voz y lo que le confirma a Google en qué
// idioma está la página. Un solo layout obligaría a un lang fijo o a hacks del
// lado del cliente que los crawlers no ven.

import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileCta } from '@/components/ui/MobileCta'
import { fontClasses } from '@/lib/fonts'
import type { Lang } from '@/lib/i18n'
import { themeCssVars } from '@/lib/theme-css'
import '@/app/globals.css'

export function BaseHtml({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={fontClasses}>
      <head>
        {/* Las variables de color, inyectadas desde theme.config.ts. Van acá y
            no en un archivo CSS para que exista un solo lugar de verdad. */}
        <style dangerouslySetInnerHTML={{ __html: themeCssVars() }} />
      </head>
      <body className="bg-background font-sans text-white antialiased">
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
        <MobileCta lang={lang} />
      </body>
    </html>
  )
}
