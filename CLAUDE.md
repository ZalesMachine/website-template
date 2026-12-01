# Website Template

Master template para los sitios de clientes de ZalesMachine: landings de
conversión B2B, sitios de varias páginas y landings de campaña, con blog
opcional. Junta lo que se construyó en el sitio de ZalesMachine y en los de sus
clientes. Se clona por cliente, se edita config y se deploya en Railway.

## Las reglas que ordenan todo

1. **Ningún componente contiene texto.** El contenido vive en
   `config/site.config.ts` y los textos de interfaz en `config/ui.config.ts`.
   Una palabra escrita en `components/` es un bug.
2. **Ningún color escrito a mano.** Todo sale de `config/theme.config.ts` como
   roles: `text-heading`, `text-body`, `text-muted`, `text-faint`, `bg-surface`,
   `border-line`, y los acentos `primary` / `secondary` / `tertiary`. Nada de
   `text-white`, hex ni rgba numérico. Es lo que permite el modo claro.
3. **Todo en el HTML del servidor.** Server components por defecto, `'use
   client'` solo en la hoja interactiva. Las animaciones nunca esconden texto
   del HTML inicial: es lo único que leen los crawlers de IA.
4. **Reduced motion siempre.** framer-motion con `useReducedMotion` (lo hace
   `MotionWrapper`), canvas con un cuadro estático, CSS cubierto en globals.
5. **Sin raya (—)** en nada que se publique, comentarios incluidos. Comas, dos
   puntos o paréntesis.

`npm run check` hace cumplir 1, 2 y 5 (`scripts/lint-template.mjs`), además de
typecheck y build.

## Estructura

```
config/
  site.config.ts      ← el contenido: páginas, bloques, nav, blog, tracking
  theme.config.ts     ← colores por rol, modo claro/oscuro, radio
  ui.config.ts        ← textos de interfaz por idioma
  types.ts            ← contrato del sitio
  blocks/             ← un tipo por bloque + la unión (index.ts)
components/
  blocks/             ← un componente por bloque + registry.tsx
  ui/                 ← primitivos (Section, MotionWrapper, Icon, CountUp, ...)
  layout/             ← BaseHtml, Shell, Header, Footer, MobileCta, Analytics
  routes/             ← la ruta única, PageView, metadata, 404
  blog/               ← índice, artículo, autor
  catalog/            ← /catalogo
lib/
  i18n.ts             ← idiomas, páginas, URLs, ui()
  routes.ts           ← qué hay en cada URL
  seo.ts              ← metadata y JSON-LD
  blog.ts, markdown.ts
  og.tsx              ← imagen de OG por URL
  agentic/            ← Markdown para agentes
  icons.ts, cta.ts, scroll.ts, theme-css.ts, fonts.ts
app/
  (default)/[[...slug]]   ← todo el idioma de la raíz
  (es)/es/[[...slug]]     ← español bajo /es, si no es el de la raíz
  (en)/en/[[...slug]]     ← inglés bajo /en, si no es el de la raíz
  og/ md/ llms.txt/ sitemap.ts robots.ts
  styles/             ← CSS de efectos, uno por familia
content/blog/         ← <slug>.<idioma>.md
examples/blocks/      ← contenido de ejemplo de cada bloque (alimenta /catalogo)
scripts/              ← lint-template, indexnow
tests/                ← node --test
```

Hay un root layout por idioma para que el `lang` del `<html>` sea correcto. Un
idioma que no corresponde a su carpeta no genera URLs: con `locales: ['es',
'en']`, `app/(es)` no produce nada y `app/(en)` produce todo el inglés.

## Agregar un bloque

1. Tipo en `config/blocks/<nombre>.ts` (`BlockBase & { type: '<nombre>'; ... }`),
   con JSDoc que diga cuándo usarlo y qué lo hace funcionar.
2. Sumarlo a la unión en `config/blocks/index.ts`.
3. Componente en `components/blocks/<Nombre>.tsx` con la firma
   `({ block, lang })`, y en `registry.tsx` (TypeScript avisa si falta).
4. Ejemplo en `examples/blocks/<nombre>.ts` y en `examples/index.ts`: aparece en
   `/catalogo`.
5. CSS propio, si hace falta, en `app/styles/`, importado en `BaseHtml.tsx`.

## Stack

- Next.js 16 App Router, todo prerenderizado (`generateStaticParams`,
  `dynamicParams = false`)
- Tailwind CSS v3 (no v4: fricciones con Turbopack)
- framer-motion para entradas y carruseles, canvas para fondos, CSS para el resto
- `next/font` (Google o local), `next/og` para las imágenes sociales
- Blog en Markdown del repo: `marked` + `sanitize-html`, sin CMS ni base
- Deploy en Railway con Dockerfile y `output: 'standalone'`
- Sin base de datos, sin auth, sin newsletter (vive en otro repo)

## Skills

| Skill | Cuándo |
|-------|--------|
| `nuevo-cliente` | Arrancar un sitio. Empezar acá. |
| `landing-copy` | Escribir o revisar el mensaje |
| `landing-arquitectura` | Qué bloques y en qué orden |
| `bloques` | Referencia de cada bloque, sus campos y variantes |
| `voz-cliente` | Armar el perfil de voz del cliente antes de escribir |
| `no-ai-slop-es` | Pasada final del copy |
| `blog-post` | Escribir y publicar un artículo |
| `seo-aeo` | Antes de lanzar, al auditar, al sumar páginas o posts |
| `iconos` | Elegir o dibujar íconos |
| `deploy-railway` | Deploy, dominio, DNS, SSL |

## Convenciones de código

- Comentarios en español, explicando **por qué**. El qué se lee en el código.
- Identificadores en inglés.
- `min-w-0` en items de grilla con contenido que no se rompe.
- Antes de commitear: `npm run check` y `npm test`.
