// proxy.ts
// Solo hace una cosa: mandar la primera visita a `/` al idioma del browser.
//
// La cookie NEXT_LOCALE (la setea el switcher del header) siempre gana sobre la
// detección, porque una elección explícita del usuario no se puede pisar con una
// heurística. Entrar directo a `/es` muestra español sin importar la cookie.
//
// Usa la convención `proxy` de Next 16, no la vieja `middleware`, que está
// deprecada y emite un warning en cada build.

import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LOCALE, IS_MONOLINGUAL, LOCALE_COOKIE, LOCALES } from '@/lib/i18n'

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
  if (IS_MONOLINGUAL) return NextResponse.next()
  if (request.nextUrl.pathname === '/' && prefersSecond(request)) {
    return NextResponse.redirect(new URL(`/${SECOND}`, request.url))
  }
  return NextResponse.next()
}

export const config = {
  // Se excluyen assets y rutas internas: correr el middleware en cada imagen es
  // gasto puro.
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
}
