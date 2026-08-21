# Website Template

Base para armar landings de conversión B2B. Se clona por cliente, se edita un
archivo de configuración y se deploya.

El contenido que viene cargado es un **ejemplo ficticio** (una empresa inventada
que instala software de gestión en pymes industriales). Está a propósito lejos de
cualquier rubro real para que se vea que la estructura no depende del negocio, y
sirve de referencia del tipo de mensaje que funciona en cada sección.

## Arrancar

```bash
npm install
npm run dev          # http://localhost:3000
```

## Armar el sitio de un cliente

El flujo completo está en `.claude/skills/nuevo-cliente/SKILL.md`, y conviene
leerlo antes de empezar, porque la parte que decide la calidad del sitio no es el
código sino qué información se le pide al cliente.

La versión corta:

1. **`config/site.config.ts`** — todo el contenido. Es el único archivo de texto.
2. **`config/theme.config.ts`** — colores.
3. **`lib/fonts.ts`** — tipografías.
4. **`public/images/`** — logo, logos de clientes, imagen de OG (1200x630).
5. `npm run check` y revisar en el navegador.

Antes de deployar: buscar `Vertio` en el proyecto. Si queda una sola mención, es
contenido de ejemplo que se filtró al sitio del cliente.

## Cómo está armado

Ningún componente contiene texto: todo sale del config. Los colores tampoco están
escritos en el CSS, salen de `theme.config.ts` a través de variables. Eso es lo
que permite reconfigurar un sitio entero sin abrir un componente.

Los acentos son **roles**, no colores: `primary` es la acción que querés que pase,
`secondary` el apoyo, `tertiary` el dato. Un componente pide "primary" sin saber
si eso es lima o naranja.

### Secciones disponibles

`hero`, `logos`, `problem`, `differentials`, `solution`, `services`, `pricing`,
`testimonials`, `faq`, `finalCta`.

El orden lo define el array `sections` del config, y **el orden es un argumento
de venta**, no una lista: cada sección responde la pregunta que el visitante se
está haciendo en ese momento. El razonamiento está en
`.claude/skills/landing-arquitectura`.

Para sacar una sección, se borra del array. Una sección sin contenido definido no
se renderiza, así que no hace falta tocar código.

## Reducir el sitio a un idioma

1. En `config/site.config.ts`: `locales: ['es']` (o `['en']`).
2. Borrar el grupo de rutas del idioma que no se usa (`app/(es)/` o `app/(en)/`).
3. Si el idioma que queda es el segundo, mover su `page.tsx` para que sirva la
   raíz.

Con un solo locale, el switcher de idioma y la detección automática se apagan
solos.

## SEO

Ya resuelto: canonical por página e idioma, hreflang con auto-referencia,
OpenGraph, Twitter Card, Organization y FAQPage en JSON-LD, sitemap, robots, un
solo h1 y jerarquía de headings correcta.

Hay una línea en `next.config.ts` que **no hay que borrar**: `htmlLimitedBots`.
Mitiga una regresión de Next 15.2+ que le saca el canonical y el title a
Googlebot. En el navegador todo se ve bien, así que sin esa línea el problema es
invisible hasta que el sitio no rankea.

Lo que hay que hacer por cliente y lo que ya no aplica (varias prácticas que se
siguen recomendando y están muertas) está en `.claude/skills/seo-aeo`.

## Deploy

```
Railway → New Project → Deploy from GitHub repo
```

Detecta el `Dockerfile` solo. Las trampas de dominio y DNS, y qué hacer cuando el
certificado SSL no se emite, están en `.claude/skills/deploy-railway`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build |
| `npm run check` | Typecheck + build. Correr antes de commitear. |

## Qué no incluye

Blog, newsletter, CMS, autenticación, e-commerce. Es una landing de conversión, y
cada una de esas cosas es un proyecto aparte.
