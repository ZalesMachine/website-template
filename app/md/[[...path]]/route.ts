// app/md/[[...path]]/route.ts
// Destino del rewrite de proxy.ts para requests con `Accept: text/markdown`.
// /md/es/blog/x devuelve el Markdown de /es/blog/x; una ruta desconocida
// devuelve 404. Responde también si alguien entra a /md directo: es el mismo
// contenido, con X-Robots-Tag noindex para no duplicar URLs en Google.

import { markdownHeaders } from '@/lib/agentic/negotiation'
import { routeMarkdown } from '@/lib/agentic/markdown'
import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n'
import { allSegments } from '@/lib/routes'

// Todo se genera en build, igual que las páginas: en el contenedor de
// producción no hay content/ para leer en runtime.
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    allSegments(lang).map((segments) => ({ path: lang === DEFAULT_LOCALE ? segments : [lang, ...segments] })),
  )
}

export async function GET(_req: Request, ctx: { params: Promise<{ path?: string[] }> }) {
  const { path } = await ctx.params
  const pathname = '/' + (path ?? []).join('/')
  const page = routeMarkdown(pathname)
  if (!page) {
    return new Response('# 404\n', { status: 404, headers: { ...markdownHeaders(DEFAULT_LOCALE), 'Cache-Control': 'no-store' } })
  }
  return new Response(page.body, { headers: markdownHeaders(page.lang) })
}
