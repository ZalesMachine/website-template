// components/layout/Footer.tsx
// Server component: contenido estático, sin interactividad.

import Image from 'next/image'
import { site } from '@/config/site.config'
import type { Lang } from '@/lib/i18n'

const LABELS: Record<Lang, { rights: string }> = {
  en: { rights: 'All rights reserved.' },
  es: { rights: 'Todos los derechos reservados.' },
}

export function Footer({ lang }: { lang: Lang }) {
  const social = Object.entries(site.brand.social ?? {}).filter(([, v]) => Boolean(v)) as [
    string,
    string,
  ][]

  return (
    <footer className="border-t border-white/10 bg-background py-8">
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between gap-5 px-4 sm:px-6 xl:px-12">
        <Image
          src={site.brand.logo}
          alt={`${site.brand.name} logo`}
          width={186}
          height={42}
          unoptimized
        />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={`mailto:${site.contact.email}`}
            className="font-mono text-[12px] text-white/60 transition-colors hover:text-white"
          >
            {site.contact.email}
          </a>
          {social.map(([name, href]) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[12px] capitalize text-white/60 transition-colors hover:text-white"
            >
              {name}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-screen-xl px-4 sm:px-6 xl:px-12">
        <p className="font-mono text-[11px] text-white/35">
          © {new Date().getFullYear()} {site.brand.name}. {LABELS[lang].rights}
        </p>
      </div>
    </footer>
  )
}
