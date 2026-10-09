// lib/markdown.ts
// Markdown a HTML seguro, con ids en los h2 para la tabla de contenido.
//
// La sanitización NO es opcional aunque el Markdown lo escriba el equipo:
// marked deja pasar HTML embebido, y la allowlist es lo único que garantiza que
// lo que se renderiza sea solo lo que .blog-prose sabe estilar. Un <iframe> o
// un <script> pegado en un .md se cae acá.
//
// SOLO SERVIDOR. Corre en build time.

import { marked } from 'marked'
import sanitizeHtml from 'sanitize-html'

/** Solo lo que .blog-prose sabe estilar. Lo demás se cae. */
const ALLOWED_TAGS = [
  'h2', 'h3', 'h4', 'p', 'a', 'strong', 'em', 'b', 'i', 'ul', 'ol', 'li',
  'blockquote', 'code', 'pre', 'hr', 'br', 'img',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'div',
]

export type TocItem = { id: string; text: string }

/** "¿Qué es un SDR?" → "que-es-un-sdr". Estable entre builds: es el ancla que se comparte. */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
}

/**
 * HTML del artículo y su tabla de contenido.
 *
 * La tabla sale de los h2, no de los h3: un índice con veinte entradas no se
 * lee, y los h2 son las preguntas que el artículo contesta. Esas mismas anclas
 * son las que un buscador o un asistente de IA pueden citar con link directo a
 * la sección.
 */
export async function renderMarkdown(body: string): Promise<{ html: string; toc: TocItem[] }> {
  // gfm para que las tablas lleguen a HTML: la tabla comparativa es el elemento
  // que hace útil una nota de comparación.
  const rawHtml = await marked.parse(body, { gfm: true, breaks: false })

  const clean = sanitizeHtml(rawHtml, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height', 'loading'],
      div: ['class'],
      h2: ['id'],
      h3: ['id'],
    },
    allowedSchemes: ['https', 'mailto'],
    transformTags: {
      // Los links externos no le pasan autoridad a nadie y no se abren encima
      // del artículo. Los internos quedan como están.
      a: (tagName, attribs) => {
        const href = attribs.href ?? ''
        if (/^https?:\/\//i.test(href)) {
          return {
            tagName,
            attribs: { ...attribs, target: '_blank', rel: 'nofollow noopener noreferrer' },
          }
        }
        return { tagName, attribs }
      },
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: 'lazy' } }),
    },
  })

  const toc: TocItem[] = []
  const used = new Set<string>()
  const withIds = clean.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const text = stripTags(inner).trim()
    let id = slugify(text) || 'seccion'
    while (used.has(id)) id = `${id}-2`
    used.add(id)
    toc.push({ id, text })
    return `<h2 id="${id}">${inner}</h2>`
  })

  // Las tablas van envueltas en un contenedor que scrollea. Una tabla de seis
  // columnas en un teléfono no se puede encoger: se desliza.
  const html = withIds
    .replace(/<table>/g, '<div class="blog-table"><table>')
    .replace(/<\/table>/g, '</table></div>')

  return { html, toc }
}

/** Texto plano de un Markdown, para conteo de palabras y para llms.txt. */
export function plainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
