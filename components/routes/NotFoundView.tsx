// components/routes/NotFoundView.tsx
// El 404. Con header y pie, para que quien llegó por un link roto tenga por
// dónde seguir en vez de cerrar la pestaña.

import { Shell } from '@/components/layout/Shell'
import { Button, CONTAINER } from '@/components/ui/Section'
import type { Lang } from '@/config/types'
import { localeHome, ui } from '@/lib/i18n'

export function NotFoundView({ lang }: { lang: Lang }) {
  const t = ui(lang)
  return (
    <Shell lang={lang}>
      <section id="hero" className="aura-hero pb-24 pt-36 md:pt-44">
        <div className={`${CONTAINER} text-center`}>
          <p className="font-mono text-sm text-faint">404</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-heading md:text-5xl">{t.notFoundTitle}</h1>
          <p className="mx-auto mt-4 max-w-md text-muted">{t.notFoundText}</p>
          <div className="mt-8">
            <Button cta={{ label: t.notFoundCta, href: localeHome(lang) }} />
          </div>
        </div>
      </section>
    </Shell>
  )
}
