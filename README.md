# website-template

El master template de sitios de ZalesMachine. Junta los componentes, las
animaciones, los patrones de copy y el SEO/AEO de los sitios que ya hicimos
(el de ZalesMachine y los de sus clientes) en una sola base que se clona por
cliente.

Sirve para tres formas de sitio, todas desde el config:

- **Landing de conversión**: una página, bloques en orden de argumento.
- **Sitio de varias páginas**: cada página es una entrada en `pages`.
- **Landing de campaña**: sin nav, noindex, con UTM automáticos en los CTA.

Más un **blog** opcional en Markdown, con todo el SEO/AEO.

## Arrancar

```bash
npm install
npm run dev          # http://localhost:3000
```

Abrí **http://localhost:3000/catalogo**: están todos los bloques con todas sus
variantes y cuándo usar cada uno.

## Armar el sitio de un cliente

Con Claude Code, pedile *"armemos el sitio de <cliente>"*: la skill
`nuevo-cliente` tiene el flujo completo, y la parte que decide la calidad del
sitio no es el código sino qué información se le pide al cliente.

Lo que se edita:

| Archivo | Qué |
|---|---|
| `config/site.config.ts` | Todo el contenido: páginas, bloques, nav, blog, tracking |
| `config/theme.config.ts` | Colores por rol y modo claro u oscuro |
| `lib/fonts.ts` | Tipografías |
| `public/images/` | Logo y logos de clientes |
| `content/blog/` | Artículos, si hay blog |

Ningún componente tiene texto ni colores propios, así que no hace falta abrir
ninguno para armar un sitio.

## Qué trae

- **31 bloques** con variantes: hero con fondo de grilla cinética, problema con
  sonar, diferenciales en carrusel 3D, solución en stepper o diagrama de nodos,
  pricing con toggle mensual/anual, tabla comparativa que se enciende por
  columnas, garantía, casos, equipo, oficinas, videos y más. Ver `/catalogo`.
- **Modo claro y oscuro** desde el tema, con tokens de texto por rol.
- **Español, inglés o los dos**, con el idioma que quieras en la raíz.
- **SEO resuelto**: canonical, hreflang con x-default, OG generada por página,
  Organization/WebSite/Breadcrumb/FAQPage/BlogPosting/Person en JSON-LD,
  sitemap y robots desde el config, el fix del bug de metadata de Next.
- **AEO**: frase de identidad única, `llms.txt` generado, cada página en
  Markdown para agentes (`Accept: text/markdown`), aviso a Bing con IndexNow.
- **Blog**: Markdown en el repo, estados draft/published/unlisted, clusters,
  relacionados, autores con página propia, tabla de contenido, video.
- **Controles**: `npm run check` falla con texto o colores en componentes, con
  rayas en el copy, con datos sin confirmar o con restos del ejemplo.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Desarrollo |
| `npm run check` | Typecheck + reglas del template + build. Antes de cada commit. |
| `npm test` | Tests de negociación de Markdown y UTM |
| `npm run indexnow -- https://dominio` | Avisa a Bing las URLs del sitemap |

## Deploy

Railway → New Project → Deploy from GitHub repo. Usa el `Dockerfile`. Las trampas
de dominio, DNS y SSL están en la skill `deploy-railway`.

## Qué no incluye

Newsletter (otro repo), CMS, autenticación, formularios propios, e-commerce.

## Licencia

MIT. Ver [LICENSE](LICENSE).
