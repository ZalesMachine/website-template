---
name: bloques
description: Referencia de los 31 bloques del template: qué hace cada uno, sus variantes, sus campos clave y de qué sitio viene. Usar al elegir bloques para una página, al llenar el config de un bloque, o antes de crear un bloque nuevo (para ver si ya existe uno que sirve).
---

# Bloques

Cada bloque es un objeto en `pages.<id>.blocks.<idioma>` con un `type`. El tipo
completo, con la guía de copy de cada campo, está en `config/blocks/<nombre>.ts`
(el editor autocompleta). El ejemplo armado, en `examples/blocks/<nombre>.ts`.
Cómo se ven: `/catalogo`.

**Antes de crear un bloque nuevo, buscar acá.** Casi todo lo que piden los
clientes es una variante de uno que existe.

Campos comunes: `id` (ancla; por defecto el `type`), y en casi todos `eyebrow`,
`heading` (SplitHeading: `before`, `highlight`, `after`) y `lede`.

## Apertura

| type | Variantes | Campos clave |
|---|---|---|
| `hero` | `background`: `aura` (default), `kinetic` (grilla que reacciona al cursor), `trail` (puntos que se encienden detrás del cursor, WebGL2), `none`. `stagger`: h1 palabra por palabra. `orbit`: dos columnas con las ofertas orbitando la marca (solo desktop) | `heading` (el único h1; `breakBefore` pone el destacado en su línea), `sub` (string o párrafos), `cta`, `ctaSecondary`, `proof: Stat[]` (números con CountUp), `note` (debajo del CTA), `channels` (logos dentro del hero), `media: Img`, `orbit: {label, href?}[]` (hasta 5; usa `brand.mark`) |
| `logos` | `variant`: `marquee` (dos filas infinitas), `grid` (estático con etiquetas de fila), `checker` (tablero con cruces) | `logos: Logo[]`, `logosSecondary`, `rowLabels`, `stat` |

## Argumento

| type | Variantes | Campos clave |
|---|---|---|
| `problem` | `variant`: `grid` (LED rojo y barrido), `bento` (con cruces). `background`: `sonar`, `fluid` (partículas en campo de ruido, canvas), `wave` (malla 3D que ondula, three.js), `spotlight` (foco suave, solo CSS), `none` | `items: {label, text, icon?, detail?}`, `verdict` (frase de cierre) |
| `differentials` | `variant`: `grid`, `carousel3d` (órbita, autoplay, flechas) | `items: {title, text, accent?, icon?, metric?}` |
| `solution` | `variant`: `layers` (capas que confluyen en el resultado con un conector), `stepper` (timeline + demo animada), `hub` (diagrama entradas → marca → salidas) | `layers: {name, text, visual?}`, `outcome`, `demo` (chat guionado), `hub {inputs, center, outputs, row}` |
| `services` | según el item: `image` (ilustración), `logo` (sublogo), `icon`, o barra de color | `items: {title, text, bullets?, accent, icon?, image?, logo?}` |
| `process` | | `steps: {name, text, owner?, deliverable?}` |
| `featureStack` | | `items: {id (mono), title?, does, helps?, proof?}` |
| `useCases` | | `items: {title, text, accent?}` |
| `beforeAfter` | | `before` / `after`: `{label, title?, paragraphs: {text, mark?: 'bad' \| 'good', note?}[][]}` |
| `media` | `layout`: `left`, `right` | `video {src, poster}` o `images: Img[]` (rotan), `caption`, `cta` |
| `criteria` | | `items: {label, icon?}` (cualquier cantidad), alrededor del isologo |

## Prueba

| type | Variantes | Campos clave |
|---|---|---|
| `stats` | `variant`: `cards`, `band`. `animate` | `items: Stat[]` (`placeholder: true` para lo no confirmado), `source` |
| `cases` | `variant`: `grid`, `carousel` (marquee en desktop, snap en mobile) | `items: {outcome, title, text, accent, company?, kpis?, person?, href?}`, `allCases` |
| `clients` | | `logos: Logo[]`, `note` |
| `testimonials` | | `items: {quote, name, role?, company, photo?, href?, metric?: Stat}` |
| `videos` | | `items: {url (YouTube), title, description?, thumbnail?}`, `cta` |

## Decisión

| type | Variantes | Campos clave |
|---|---|---|
| `comparisonMatrix` | `pin` (fija la tabla mientras se encienden las columnas) | `columns: {name, highlight?, accent?}`, `rows: {criterion, cells: (true \| false \| 'partial' \| string)[]}`, `swipeHint` |
| `costComparison` | | `options` (2 a 4): `{name, price, priceNote?, rows, verdict?, featured?, dimmed?}`, `highlights` |
| `pricing` | precio fijo (`price`) o toggle mensual/anual (`monthly`/`yearly` + `billing`) | `plans: {name, text, features, cta, featured?, includes?, custom?, placeholder?, guarantee?}`, `validity` |
| `guarantee` | | `chip`, `steps`, `outcome {title, branches}`, `finePrint`. Id por defecto `garantia`: los sellos de pricing linkean ahí |
| `limits` | | `included {title, items}`, `excluded {title, items}`, `aside` |
| `faq` | | `items: {q, a, link?, table?}`. Todas las FAQ de una página van a un solo FAQPage |
| `ctaBand` | `glow`: halo de gradiente animado, para la invitación que más importa | `text`, `cta`, `logos?` |
| `finalCta` | `orbit`: tarjeta de dos columnas con las ofertas orbitando la marca, partículas y brillo que sigue al mouse | `heading`, `sub`, `cta`, `note`, `orbit?: {label, href?}[]` (hasta 5) |

## Páginas internas

| type | Variantes | Campos clave |
|---|---|---|
| `catalog` | `variant`: `cards` (índice), `full` (detalle con nav de anclas). `beam` (cards): un haz recorre el borde de cada tarjeta | `items: {slug, href?, name, summary, accent, icon?, features?, partners?, body?}` (`href` manda la tarjeta a su propia página), `detailPath`, `detailCta` |
| `channels` | | `channels: {label, value, href, icon, accent, featured?}`, `steps` (qué pasa después) |
| `team` | | `members: {name, role, photo?, linkedin?}`, `initialVisible` |
| `offices` | | `items: {city, address?, main?, href?}`, `map?: Img` (imagen, no iframe), `mainLabel` |
| `contact` | | `address`, `phone`, `whatsapp`, `email` (cada uno aparece si está; los valores caen en `site.contact`), `cta` |
| `prose` | | `heading`, `body` (Markdown), `updated`, `asPageTitle` |

## Efectos: cuándo y cuánto pesan

Salieron de un cliente (servicios premium, fondo oscuro). Son para marcas que
piden impacto. En un rubro sobrio, con uno por página alcanza; con más, el
sitio parece una demo de efectos.

- **Livianos** (CSS o canvas 2D, sin dependencias): `problem.background:
  'spotlight'`, `ctaBand.glow`, `catalog.beam`, `problem.background: 'fluid'`.
- **WebGL**: `hero.background: 'trail'` (shader propio) y `theme.buttons:
  'metal'` (botón de metal líquido, `@paper-design/shaders`).
- **three.js**: `problem.background: 'wave'`. Se importa dinámico: solo pesa en
  la página que lo usa.

Todos toman los colores del tema, se pausan fuera de pantalla y con "reducir
movimiento" quedan quietos. Probarlos también en `mode: 'light'`.

## Reglas que valen para todos

- **Íconos** por token (`'clock'`, `'users'`, o uno propio `'brand-*'`). Ver skill `iconos`.
- **Acentos** por rol: `'primary' | 'secondary' | 'tertiary'`. Si un bloque los
  alterna solo, no hace falta ponerlos.
- **Números sin confirmar**: `placeholder: true` en `Stat`, en planes y en KPIs.
  Se ven marcados en desarrollo y `npm run check` no deja deployar.
- **Imágenes**: `Img` con `alt` obligatorio. Logos sin `src` muestran el nombre.
- **CTA**: `{label, href, external?, track?}`. `track` suma los UTM de la página.
- **Textos de interfaz** ("Ver más", "Anterior", "Recomendado"): vienen de
  `config/ui.config.ts`. Las etiquetas propias de un bloque (por ejemplo
  `mainLabel` en `offices`) son campos del bloque.

## Crear un bloque nuevo

Solo si ninguno de arriba sirve con sus variantes. Los pasos están en
`CLAUDE.md` ("Agregar un bloque"). La vara: texto solo desde el config, colores
solo por rol, server component salvo la hoja interactiva, reduced motion, y su
ejemplo en `examples/` para que aparezca en `/catalogo`. Si sirve para otro
cliente, va también al repo `website-template`.
