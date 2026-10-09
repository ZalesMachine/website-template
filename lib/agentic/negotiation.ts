// lib/agentic/negotiation.ts
// Negociación de contenido para agentes: ¿esta request quiere Markdown?
//
// Un navegador manda `Accept: text/html,...` y sigue recibiendo HTML. Un agente
// que manda `Accept: text/markdown` recibe la misma página en Markdown. La
// regla vive acá y no en el proxy para poder probarla sin levantar Next
// (tests/negotiation.test.ts).
//
// Markdown gana solo si aparece en el Accept con q > 0 y con una q mayor o
// igual que la de text/html. `*/*` no cuenta como pedir Markdown: todos los
// clientes lo mandan.

export const MARKDOWN_TYPE = 'text/markdown'

type Pref = { type: string; q: number }

function parseAccept(accept: string): Pref[] {
  return accept
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [type, ...params] = part.split(';').map((p) => p.trim())
      const qParam = params.find((p) => p.toLowerCase().startsWith('q='))
      const q = qParam ? Number(qParam.slice(2)) : 1
      return { type: type.toLowerCase(), q: Number.isFinite(q) ? q : 0 }
    })
}

/** true si el cliente prefiere Markdown por sobre HTML. */
export function prefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false
  const prefs = parseAccept(accept)
  const md = prefs.find((p) => p.type === MARKDOWN_TYPE || p.type === 'text/x-markdown')
  if (!md || md.q <= 0) return false
  const html = prefs.find((p) => p.type === 'text/html')
  return !html || md.q >= html.q
}

/** Headers de una respuesta Markdown. `Vary: Accept` es lo que evita que un CDN
 *  le sirva el Markdown cacheado a un navegador. */
export function markdownHeaders(lang: string): HeadersInit {
  return {
    'Content-Type': `${MARKDOWN_TYPE}; charset=utf-8`,
    'Content-Language': lang,
    Vary: 'Accept',
    'X-Robots-Tag': 'noindex',
    'Cache-Control': 'public, max-age=300, s-maxage=3600',
  }
}
