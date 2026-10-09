// components/layout/Shell.tsx
// Header, contenido, pie y CTA fijo. Lo usa toda página del sitio.
//
// Vive en la página y no en el layout porque depende de la página: una landing
// de campaña lleva el header sin nav y el CTA con sus UTM; un post necesita que
// el switcher de idioma apunte a su traducción.

import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileCta } from '@/components/layout/MobileCta'
import { site } from '@/config/site.config'
import type { Cta, Lang } from '@/config/types'

export function Shell({
  lang,
  alternates,
  children,
  campaign = false,
  cta,
}: {
  lang: Lang
  alternates?: Partial<Record<Lang, string>>
  children: ReactNode
  /** Landing de campaña: header sin nav y pie mínimo. */
  campaign?: boolean
  /** CTA del header y la barra mobile. Por defecto, `site.headerCta`. */
  cta?: Cta
}) {
  const action = cta ?? site.headerCta[lang]
  return (
    <>
      <Header lang={lang} alternates={alternates} showNav={!campaign} cta={action} />
      <main id="contenido">{children}</main>
      <Footer lang={lang} minimal={campaign} />
      <MobileCta cta={action} />
    </>
  )
}
