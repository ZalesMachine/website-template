// components/layout/Footer.tsx
// El pie. Server component: contenido estático.
//
// Partes opcionales, todas desde el config:
//  · `footerNav`: columnas de links (sitio de varias páginas)
//  · `brand.license`: matrícula que el rubro obliga a mostrar, con sello
//  · `credit`: "sitio por ..."
// En una landing de campaña (`minimal`) queda logo, descripción y derechos: el
// pie no tiene que abrir salidas que compitan con el CTA.

import Image from 'next/image'
import Link from 'next/link'
import { externalProps } from '@/components/ui/Section'
import { site } from '@/config/site.config'
import { CONTAINER } from '@/components/ui/Section'
import { ui, type Lang } from '@/lib/i18n'

export function Footer({ lang, minimal = false }: { lang: Lang; minimal?: boolean }) {
  const t = ui(lang)
  const social = Object.entries(site.brand.social ?? {}).filter(([, v]) => Boolean(v)) as [string, string][]
  const columns = minimal ? [] : (site.footerNav?.[lang] ?? [])
  const license = site.brand.license
  const credit = site.credit?.[lang]
  const c = site.contact

  return (
    <footer className="border-t border-line bg-background pb-24 pt-12 md:pb-10">
      <div className={`${CONTAINER} grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]`}>
        <div className="min-w-0">
          <Image src={site.brand.logo} alt={site.brand.name} width={186} height={42} unoptimized className="h-9 w-auto" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.brand.description[lang]}</p>
          {!minimal && (
            <div className="mt-5 flex flex-col gap-1.5 text-sm">
              <a href={`mailto:${c.email}`} className="text-muted transition-colors hover:text-heading">
                {c.email}
              </a>
              {c.phone && (
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="text-muted transition-colors hover:text-heading">
                  {c.phone}
                </a>
              )}
              {c.address && (
                <span className="text-muted">
                  {c.address.street}, {c.address.city}
                </span>
              )}
            </div>
          )}
          {!minimal && social.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {social.map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  {...externalProps(true)}
                  className="font-mono text-[12px] capitalize text-muted transition-colors hover:text-heading"
                >
                  {name}
                </a>
              ))}
            </div>
          )}
        </div>

        {columns.length > 0 && (
          <div className="grid min-w-0 grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title} className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-muted transition-colors hover:text-heading">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {license && (
        <div className={`${CONTAINER} mt-10`}>
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-line p-4">
            {license.seal && (
              <Image
                src={license.seal.src}
                alt={license.seal.alt}
                width={license.seal.width ?? 64}
                height={license.seal.height ?? 64}
                unoptimized
                className="h-12 w-auto"
              />
            )}
            <p className="text-xs leading-relaxed text-muted">
              {license.label[lang]} <span className="font-mono text-body">{license.number}</span>
            </p>
          </div>
        </div>
      )}

      <div className={`${CONTAINER} mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6`}>
        <p className="font-mono text-[11px] text-faint">
          © {new Date().getFullYear()} {site.brand.legalName ?? site.brand.name}. {t.rights}
        </p>
        {credit && (
          <a href={credit.href} {...externalProps(true)} className="font-mono text-[11px] text-faint transition-colors hover:text-heading">
            {credit.label}
          </a>
        )}
      </div>
    </footer>
  )
}
