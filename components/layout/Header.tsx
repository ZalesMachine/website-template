'use client'
// components/layout/Header.tsx
// Header fijo con nav, switcher de idioma y CTA.
//
// Dos cosas acá salieron de bugs reales y conviene no "simplificarlas":
//
// 1. `hrefFor()`. Los items del nav son anclas (#pricing) que solo existen en la
//    home. Si el usuario está en otra página, hacer preventDefault y buscar el
//    elemento no encuentra nada y el click no hace absolutamente nada. Resuelve
//    el ancla a `/es#pricing` cuando está fuera de la home.
// 2. El logo es un Link real, no un div con onClick. Con onClick no se puede
//    abrir en pestaña nueva ni copiar el destino, y no aparece como link para
//    un lector de pantalla.

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { site } from '@/config/site.config'
import { DEFAULT_LOCALE, IS_MONOLINGUAL, LOCALE_COOKIE, localeHome, type Lang } from '@/lib/i18n'

function LanguageSwitcher({ lang }: { lang: Lang }) {
  // La elección explícita del usuario tiene que sobrevivir a la detección
  // automática, y para eso está la cookie.
  const setLocale = (l: Lang) => {
    document.cookie = `${LOCALE_COOKIE}=${l};path=/;max-age=31536000;samesite=lax`
  }

  const base =
    'flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium transition-colors min-h-[28px]'

  return (
    <div
      className="flex gap-0.5 rounded-full border border-white/20 bg-white/[0.05] p-0.5"
      role="group"
      aria-label={lang === 'es' ? 'Idioma' : 'Language'}
    >
      {site.locales.map((l) => (
        <a
          key={l}
          href={localeHome(l)}
          onClick={() => setLocale(l)}
          className={`${base} ${
            l === lang ? 'bg-primary text-background' : 'text-white/60 hover:text-white'
          }`}
          aria-current={l === lang ? 'true' : undefined}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  )
}

export function Header({ lang }: { lang: Lang }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  const home = localeHome(lang)
  const links = site.nav[lang]
  const cta = site.headerCta[lang]
  const onHome = pathname === home || (lang === DEFAULT_LOCALE && pathname === '/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /** Un ancla fuera de la home tiene que navegar a la home con el hash. */
  const hrefFor = (href: string) => (href.startsWith('#') && !onHome ? `${home}${href}` : href)

  const onLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false)
    if (!href.startsWith('#') || !onHome) return
    const el = document.getElementById(href.slice(1))
    if (el) {
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 ${
        scrolled ? 'border-b border-white/10 bg-background/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6 xl:px-12">
        <Link href={home} aria-label={`${site.brand.name} home`}>
          <Image
            src={site.brand.logo}
            alt={`${site.brand.name} logo`}
            width={168}
            height={38}
            unoptimized
            priority
          />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={hrefFor(link.href)}
              onClick={(e) => onLinkClick(e, link.href)}
              className="flex min-h-[44px] items-center text-sm text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          {!IS_MONOLINGUAL && <LanguageSwitcher lang={lang} />}
          <a
            href={cta.href}
            {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex min-h-[44px] items-center border border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
          >
            {cta.label}
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          {!IS_MONOLINGUAL && <LanguageSwitcher lang={lang} />}
          <button
            className="text-white"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={lang === 'es' ? 'Abrir menú' : 'Toggle menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-background md:hidden"
          >
            <div className="flex flex-col py-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={hrefFor(link.href)}
                  onClick={(e) => onLinkClick(e, link.href)}
                  className="flex min-h-[44px] items-center px-6 py-3 text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={cta.href}
                {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                {cta.label} →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
