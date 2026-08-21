# Website Template

Base para armar landings de conversión B2B rápido. Se clona por cliente, se
edita la configuración y se deploya.

## La regla que ordena todo

**Ningún componente contiene texto.** Todo el contenido vive en
`config/site.config.ts`. Si aparece una palabra hardcodeada en `components/`, es
un bug: significa que ese sitio ya no se puede reconfigurar sin editar código.

Lo mismo con los colores: salen de `config/theme.config.ts`. Un hex escrito en un
componente o en el CSS rompe la parametrización.

## Estructura

```
config/
  site.config.ts     ← el único archivo a editar por cliente
  theme.config.ts    ← colores y radios
  types.ts           ← contrato de lo configurable
lib/
  seo.ts             ← metadata y JSON-LD, centralizados
  i18n.ts            ← idiomas y rutas
  fonts.ts           ← tipografías (next/font necesita imports estáticos)
  theme-css.ts       ← theme.config → variables CSS
components/
  HomePage.tsx       ← ensambla las secciones según el config
  sections/          ← una por sección, sin texto propio
  ui/Section.tsx     ← primitivos compartidos
  layout/            ← Header, Footer, BaseHtml
app/
  (en)/              ← idioma default, sin prefijo
  (es)/es/           ← segundo idioma
```

Hay dos root layouts, uno por idioma, para que el `lang` del `<html>` sea
correcto. Es lo que usan los lectores de pantalla para elegir la voz y lo que le
confirma el idioma a Google.

## Stack

- Next.js 16 App Router (no Pages Router)
- Tailwind CSS v3 (no v4: todavía tiene fricciones con Turbopack)
- `next/font/google` para auto-hospedar tipografías
- framer-motion solo para las entradas al hacer scroll
- Deploy en Railway con Dockerfile y `output: 'standalone'`
- Sin base de datos, sin CMS, sin autenticación: es una landing

## Skills

Cargar según la tarea:

| Skill | Cuándo |
|-------|--------|
| `nuevo-cliente` | Arrancar un sitio nuevo. Empezar acá. |
| `landing-copy` | Escribir o revisar el mensaje |
| `landing-arquitectura` | Decidir qué secciones y en qué orden |
| `seo-aeo` | Antes de lanzar, o al auditar |
| `deploy-railway` | Deploy, dominio, DNS, problemas de SSL |

## Convenciones de código

- Todo componente que no necesita estado o efectos es server component. `'use
  client'` solo cuando hace falta de verdad: es lo que mantiene el contenido en
  el HTML inicial, que es lo que los crawlers de IA pueden leer.
- Los comentarios explican **por qué**, no qué. El qué se lee en el código.
- Los acentos se piden por rol (`primary`, `secondary`, `tertiary`), nunca por
  color. Es lo que permite cambiar la identidad sin tocar componentes.
- `min-w-0` en los items de un grid cuyo contenido puede no romperse (tablas,
  líneas de código, texto con `whitespace-nowrap`). Sin eso, un item define el
  ancho mínimo de toda la grilla e infla el layout en mobile.
- Antes de commitear: `npm run check` (typecheck + build).

## Convención de estilo del texto

Sin em dashes (—) en el contenido del sitio. Es una preferencia del autor,
consistente en todos sus proyectos. Se usan comas, dos puntos o punto y coma
según corresponda. El interpunct (·) sí se usa como separador en elementos mono.

## Lo que este template no hace

Blog, newsletter, CMS, autenticación, e-commerce. Es una landing de conversión.
Cada una de esas cosas es un proyecto aparte y meterlas acá haría el template más
difícil de reusar, que es justamente lo que tiene que ser fácil.
