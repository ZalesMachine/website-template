'use client'
// components/layout/Header.tsx
// Header fijo con nav (con submenús), switcher de idioma y CTA.
//
// Cosas que salieron de bugs reales y conviene no "simplificar":
//
// 1. `onAnchorClick`. Un ancla de la página actual tiene que hacer scroll, no
//    navegar: un Link de Next a /#precios estando en / salta al tope. Fuera de
//    esa página se deja navegar y el navegador resuelve el hash.
// 2. El scroll usa scrollSuaveA y no scrollIntoView: el segundo calcula el
//    destino una sola vez, y si una imagen termina de cargar en el camino el
//    scroll aterriza en cualquier lado (ver lib/scroll.ts).
// 3. Los submenús se abren con hover Y con focus-within, sin estado. Con solo
//    hover no se llega con teclado.
// 4. `onScroll()` se llama al montar: sin eso, recargar la página a mitad de
//    scroll muestra el header como si estuviera arriba de todo (dos sitios
//    lo arreglaron por separado).
// 5. El switcher lleva a la MISMA página en el otro idioma (`alternates`), no a
//    la home. Si la página no existe en ese idioma, va a la home de ese idioma.

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { LiquidMetalButton } from '@/components/ui/LiquidMetalButton'
import { externalProps } from '@/components/ui/Section'
import { theme } from '@/config/theme.config'
import { site } from '@/config/site.config'
import type { Cta, NavLink } from '@/config/types'
import { IS_MONOLINGUAL, LOCALE_COOKIE, localeHome, ui, type Lang } from '@/lib/i18n'
import { scrollSuaveA } from '@/lib/scroll'

function LanguageSwitcher({ lang, alternates }: { lang: Lang; alternates: Partial<Record<Lang, string>> }) {
  // La elección explícita del usuario tiene que sobrevivir a la detección
  // automática, y para eso está la cookie.
  const setLocale = (l: Lang) => {
    document.cookie = `${LOCALE_COOKIE}=${l};path=/;max-age=31536000;samesite=lax`
  }
  const base =
    'flex min-h-[28px] items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors'

  return (
    <div className="flex gap-0.5 rounded-full border border-line bg-surface p-0.5" role="group" aria-label={ui(lang).language}>
      {site.locales.map((l) => (
        <a
          key={l}
          href={alternates[l] ?? localeHome(l)}
          hrefLang={l}
          onClick={() => setLocale(l)}
          className={`${base} ${l === lang ? 'bg-primary-strong text-on-primary' : 'text-muted hover:text-heading'}`}
          aria-current={l === lang ? 'true' : undefined}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  )
}

export function Header({
  lang,
  alternates = {},
  showNav = true,
  cta,
}: {
  lang: Lang
  alternates?: Partial<Record<Lang, string>>
  /** false en landings de campaña: solo logo y CTA, para no abrir salidas. */
  showNav?: boolean
  cta: Cta
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const t = ui(lang)
  const home = localeHome(lang)
  const links: NavLink[] = showNav ? site.nav[lang] : []

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const samePath = (path: string) => (path || pathname) === pathname

  const isActive = (href: string) => {
    if (href.startsWith('#')) return false
    const path = href.split('#')[0] || '/'
    return path === home ? pathname === home : pathname.startsWith(path)
  }

  const onAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false)
    setOpenGroup(null)
    const [path, hash] = href.split('#')
    if (!hash || !samePath(path)) return
    const el = document.getElementById(hash)
    if (el) {
      e.preventDefault()
      history.replaceState(null, '', `#${hash}`)
      scrollSuaveA(el)
    }
  }

  const linkClass = (href: string) =>
    `flex min-h-[44px] items-center text-sm transition-colors ${
      isActive(href) ? 'text-primary-strong' : 'text-muted hover:text-heading'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-[background-color,border-color,box-shadow] duration-200 md:h-[4.5rem] ${
        scrolled || isOpen ? 'border-b border-line bg-[var(--glass)] shadow-card backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-full max-w-screen-xl items-center justify-between gap-4 px-4 sm:px-6 xl:px-12">
        <Link href={home} aria-label={`${site.brand.name}, ${t.home}`} className="shrink-0">
          <Image
            src={site.brand.logo}
            alt={site.brand.name}
            width={168}
            height={38}
            unoptimized
            priority
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href} className="group relative">
              <Link
                href={link.href}
                onClick={(e) => onAnchorClick(e, link.href)}
                className={`${linkClass(link.href)} ${link.children ? 'gap-1' : ''}`}
                {...(link.children ? { 'aria-haspopup': 'true' as const } : {})}
              >
                {link.label}
                {link.children && <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />}
              </Link>

              {link.children && (
                <ul className="invisible absolute left-1/2 top-full min-w-[15rem] -translate-x-1/2 rounded-card border border-line bg-background p-2 opacity-0 shadow-card transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {link.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={(e) => onAnchorClick(e, child.href)}
                        className="flex flex-col rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                      >
                        <span className="text-sm text-heading">{child.label}</span>
                        {child.description && <span className="mt-0.5 text-xs text-muted">{child.description}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

          {!IS_MONOLINGUAL && (
            <li>
              <LanguageSwitcher lang={lang} alternates={alternates} />
            </li>
          )}

          <li>
            {theme.buttons === 'metal' ? (
              <LiquidMetalButton cta={cta} compact />
            ) : (
              <a
                href={cta.href}
                {...externalProps(cta.external)}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-primary-strong px-4 py-2 text-sm font-semibold text-on-primary transition-all hover:brightness-105"
              >
                {cta.label}
              </a>
            )}
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          {!IS_MONOLINGUAL && <LanguageSwitcher lang={lang} alternates={alternates} />}
          {links.length > 0 ? (
            <button
              className="grid h-11 w-11 place-items-center text-heading"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          ) : (
            <a
              href={cta.href}
              {...externalProps(cta.external)}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-primary-strong px-3 text-sm font-semibold text-on-primary"
            >
              {cta.label}
            </a>
          )}
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-background md:hidden"
          >
            <ul className="flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto py-2">
              {links.map((link) => (
                <li key={link.href}>
                  {link.children ? (
                    <>
                      <button
                        onClick={() => setOpenGroup((g) => (g === link.href ? null : link.href))}
                        className="flex min-h-[44px] w-full items-center justify-between px-6 py-3 text-left text-sm text-muted"
                        aria-expanded={openGroup === link.href}
                      >
                        {link.label}
                        <ChevronDown size={16} className={`transition-transform ${openGroup === link.href ? 'rotate-180' : ''}`} />
                      </button>
                      {openGroup === link.href && (
                        <ul className="ml-6 border-l border-line">
                          {link.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={(e) => onAnchorClick(e, child.href)}
                                className="flex min-h-[44px] items-center px-5 py-2 text-sm text-muted"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={(e) => onAnchorClick(e, link.href)}
                      className={`flex min-h-[44px] items-center px-6 py-3 text-sm ${
                        isActive(link.href) ? 'text-primary-strong' : 'text-muted'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="px-6 py-3">
                <a
                  href={cta.href}
                  {...externalProps(cta.external)}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-lg bg-primary-strong text-sm font-semibold text-on-primary"
                >
                  {cta.label}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
