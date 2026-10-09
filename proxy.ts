// proxy.ts
// Dos trabajos:
//
// 1. Idioma: manda la primera visita a `/` al idioma del browser. La cookie
//    NEXT_LOCALE (la setea el switcher) siempre gana sobre la detección: una
//    elección explícita no se pisa con una heurística.
// 2. Markdown para agentes: un pedido con `Accept: text/markdown` recibe la
//    misma página en Markdown (app/md). Es lo que leen los agentes de IA que
//    navegan sitios, y les ahorra parsear HTML. Ver skill seo-aeo.
//
// Usa la convención `proxy` de Next 16, no la vieja `middleware`.

import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LOCALE, IS_MONOLINGUAL, LOCALE_COOKIE, LOCALES } from '@/lib/i18n'
import { prefersMarkdown } from '@/lib/agentic/negotiation'

/** El segundo idioma, el que vive bajo prefijo. */
const SECOND = LOCALES.find((l) => l !== DEFAULT_LOCALE)

function prefersSecond(request: NextRequest): boolean {
  if (!SECOND) return false
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value
  if (cookie === SECOND) return true
  if (cookie === DEFAULT_LOCALE) return false
  const header = request.headers.get('accept-language') ?? ''
  const primary = header.split(',')[0]?.trim().toLowerCase() ?? ''
  return primary.startsWith(SECOND)
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (prefersMarkdown(request.headers.get('accept'))) {
    const target = request.nextUrl.clone()
    target.pathname = `/md${pathname === '/' ? '' : pathname}`
    return NextResponse.rewrite(target)
  }

  if (!IS_MONOLINGUAL && pathname === '/' && prefersSecond(request)) {
    return NextResponse.redirect(new URL(`/${SECOND}`, request.url))
  }
  return NextResponse.next()
}

export const config = {
  // Se excluyen assets y rutas internas: correr el proxy en cada imagen es
  // gasto puro.
  matcher: [
    '/((?!api|md|og|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|llms.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|mp4)$).*)',
  ],
}
