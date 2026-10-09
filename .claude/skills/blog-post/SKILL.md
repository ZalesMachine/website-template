---
name: blog-post
description: Cómo escribir y publicar un post del blog en este template, desde la estructura (respuesta rápida, h2 como preguntas, tabla, límites honestos) hasta el frontmatter, las traducciones y el flujo de borrador a publicado con IndexNow. Usar cuando hay que escribir un post nuevo, revisar uno antes de publicarlo, traducirlo, o cuando alguien pregunta cómo se publica algo en el blog.
---

# Escribir y publicar un post

Un post no es contenido para tener contenido. Tiene un trabajo: **responder una
búsqueda entera**, tan bien que el lector no necesite abrir otra pestaña y que
un asistente de IA lo pueda citar con link a la sección exacta. Todo lo de abajo
sale de ese trabajo.

Ejemplo en el repo: `content/blog/costo-real-por-unidad.es.md` (y su traducción
`.en.md`). Leelo antes de escribir el primero.

## Dónde vive

```
content/blog/<slug>.es.md
content/blog/<slug>.en.md      ← la traducción, mismo slug
public/blog/<slug>/            ← las imágenes del post
```

El archivo es la interfaz y git es el historial: no hay CMS. La URL es
`/<blog.path>/<slug>`, con el prefijo de idioma (`/en/...`) si no es el idioma
principal del sitio. `blog.path` está en `site.config.ts`.

## La estructura

### 1. La apertura contesta

El primer párrafo nombra la situación del lector y dice qué va a encontrar. Sin
"En el mundo actual", sin contexto histórico, sin definir lo obvio.

> El costo por unidad que se conoce a fin de mes sirve para el balance, pero no
> para decidir nada: cuando llega, el turno que lo disparó ya pasó hace tres
> semanas. Esta nota explica qué datos hacen falta para tenerlo por turno, de
> dónde salen en una planta pyme y por qué la mayoría de los intentos terminan
> en un número que nadie cree.

Una escena concreta funciona mejor que una tesis ("Un SDR abre su lista un lunes
a la mañana. Tiene doscientas empresas. Eso es todo lo que tiene.").

### 2. `## Respuesta rápida`

Siempre, y siempre segunda. Es la respuesta entera en cinco o seis viñetas, con
el rótulo en negrita y el dato concreto:

```markdown
## Respuesta rápida

- **El output:** 73 empresas con señal, 392 contactos y 216 teléfonos.
- **El costo:** unos 10 dólares de APIs.
- **La conclusión incómoda:** ninguna señal sola cubre tu lista entera.
```

El que solo lee esto se va con la respuesta. El que sigue leyendo, se va con el
cómo. Es también el bloque que más citan los asistentes.

### 3. Cada h2 es una pregunta que se hace el lector

Listá las preguntas que alguien se hace después de leer la respuesta rápida, en
el orden en que aparecen, y cada una es un h2: "¿Por qué el número de fin de mes
no sirve para operar?", "¿De dónde salen los datos?", "¿Cuál usar?".

Los h2 son tres cosas a la vez:

- **La tabla de contenido** del post (se arma sola con los h2, no con los h3).
- **Las anclas** (`#de-donde-salen-los-datos`), que se generan del texto del h2.
  Son las que un buscador o un asistente citan con link directo. Cambiar un h2
  de un post publicado rompe los links que ya circulan.
- **El esquema** con el que Google entiende el post.

Los h3 son los pasos o las partes dentro de una pregunta. Nunca h4 suelto bajo
un h2.

Las preguntas en español abren con "¿". Siempre.

### 4. Una tabla cuando hay comparación

Si el post compara herramientas, opciones, costos o fuentes, va una tabla. Es el
elemento que hace útil una nota de comparación y el que más se copia. Las
tablas de Markdown (gfm) llegan a HTML y en el teléfono scrollean de costado.

| Dato | Dónde está hoy | Problema típico |
|---|---|---|
| Unidades buenas | Planilla del supervisor | Se carga al final del turno, de memoria |

### 5. Lo que no funcionó, o los límites

Una sección honesta: qué no funcionó, para quién no sirve, qué no resuelve. Es
lo que separa un post de un folleto y lo que hace creíble todo lo demás. "Esto
no aplica a todo" seguido de qué no aplica vale más que tres párrafos de
beneficios.

### 6. Números reales

Con unidad, período y de dónde salen. Un número que no se puede sostener en una
llamada no va (misma regla que en `landing-copy`). Si no hay número, se dice el
criterio, no se inventa un porcentaje.

### 7. El cierre

El último punto concreto o el paso siguiente. Sin "En conclusión" ni un párrafo
que repite lo anterior. El CTA del cliente ya lo pone el template al pie de cada
post (`blog.cta` en `site.config.ts`), así que el texto no necesita pedir la
reunión.

## Reglas de contenido

### Sin anécdotas internas que a nadie le importan

"Esta semana pasamos 63 leads por un proveedor y cuatro mails rebotaron" habla
de la semana de la empresa, no del problema del lector, y cuatro casos no
prueban nada. La evidencia tiene que servirle al lector para decidir o actuar:
un principio, un criterio, un orden de trabajo, o una medición con una muestra
que de verdad sostenga algo. Si el dato sale de "lo que hicimos hoy" y es chico,
se corta.

### El principio, no la mecánica interna

Escribí al nivel de la decisión que toma el lector, no del detalle de cómo
funciona la herramienta del cliente por dentro.

- Mal: "Si el sistema conoce 'CFO' pero no 'Chief Financial Officer', el lead
  recibe el mensaje genérico."
- Bien: "La propuesta de valor cambia por cargo, industria y tipo de empresa.
  Segmentala antes de escribir el primer mensaje."

La prueba: **¿esto lo puede aplicar alguien que no usa las herramientas del
cliente?** Si no, buscá el principio que hay detrás y escribí ese. Un caso
concreto puede aparecer para ilustrar el principio, nunca en su lugar.

### La autoridad es el cliente, no un analista

No se citan consultoras ni informes de analistas (Gartner, Forrester,
McKinsey, los "State of" de los vendors) como respaldo. Citarlos le cede la
autoridad a ellos, y la marca tiene que sonar a quien opera y sabe lo que ve.

- Las afirmaciones sobre el mercado se dicen desde la experiencia propia ("lo
  vemos en los proyectos que hacemos"), sin inventar porcentajes.
- Sí se puede usar: precios y documentación oficial de una herramienta, la
  definición de quien hace el producto, noticias, y los marcos clásicos que el
  cliente aprobó.
- Si un dato solo existe en un informe de consultora, se saca el dato.

### Nada inventado

Ni anécdotas, ni clientes, ni citas, ni números. Si el post necesita un ejemplo
y no hay uno real, se pide. Un post con un caso inventado es un problema de
reputación del cliente, no de estilo.

### Variantes por país o rubro

Una versión por país (o por rubro) solo si tiene sustancia distinta: costos,
leyes, métricas propias. Si cambiando el nombre del país el texto sigue siendo
cierto, es una página puerta (doorway) y Google la trata como spam.

### Estilo

- Sin raya (el guion largo). `npm run check` falla si hay una en `content/`.
- "¿" y "¡" de apertura, siempre.
- La voz del cliente si existe `docs/voz.md` (ver `voz-cliente`).
- Pasada final con `no-ai-slop-es`.

## Largo

El post termina cuando la búsqueda está respondida entera. Para un post pilar
(el que responde la pregunta grande de un tema), lo típico son **1.000 a 2.000
palabras**. Una pregunta chica se responde en 600 y está bien. Lo que no se hace
es estirar: un párrafo que no responde nada baja la calidad de los que sí.

## Frontmatter

Mapa plano de `clave: valor`, una por línea. Comillas para valores con dos
puntos. Los comentarios con `#` se ignoran. No hay listas ni valores multilínea.

```yaml
---
title: "Cómo calcular el costo real por unidad en una planta pyme (sin esperar al cierre de mes)"
description: "Qué datos hacen falta para saber el costo por unidad por turno, de dónde sacarlos sin cambiar el ERP y qué errores dan números que nadie cree."
date: 2026-09-15
updated: 2026-10-02            # opcional
status: draft
cluster: costos                # opcional
author: equipo                 # opcional
excerpt: "El costo por unidad que llega a fin de mes sirve para el balance, no para decidir."
video: https://www.youtube.com/watch?v=XXXXXXXXXXX   # opcional
cover: /blog/costo-real-por-unidad/portada.png       # opcional
---
```

| Campo | Obligatorio | Qué es |
|---|---|---|
| `title` | Sí | El h1 del post **y** el `<title>` de la página. No hay campo aparte |
| `description` | Recomendado | Meta description y texto de la imagen para compartir. Si falta, usa `excerpt` |
| `date` | Sí | Fecha de publicación, ISO (`2026-10-09`). Ordena el índice |
| `updated` | No | Última actualización que cambió el contenido. Se publica como fecha de modificación |
| `status` | No | `draft` (default si falta), `published` o `unlisted` |
| `cluster` | No | Clave del tema. Tiene que existir en `blog.clusters` con su nombre por idioma |
| `author` | No | Clave en `blog.authors`. Le da al post una página de autor |
| `excerpt` | No | El texto de la tarjeta en el índice y en relacionados |
| `video` | No | URL de YouTube. La página dibuja el reproductor |
| `cover` | No | Ruta de una imagen de portada en `public/` |

### Title, h1 y description

- **`title`**: como es h1 y `<title>` a la vez, la frase que la gente busca va
  en los primeros 50 a 60 caracteres. Lo que sigue (un paréntesis, el ángulo)
  puede cortarse en el resultado de Google sin que se pierda el tema.
- **`description`**: de **140 a 155 caracteres**. No es factor de ranking pero
  decide el click. Dice qué se lleva el lector, no repite el título.
- **Slug**: corto, sin tildes, con la frase buscada. No se cambia después de
  publicar.

### Status

| Status | ¿Existe la URL? | ¿Índice del blog? | ¿Sitemap y llms.txt? | Para qué |
|---|---|---|---|---|
| `draft` | No, ni se genera | No | No | Escribiendo |
| `unlisted` | Sí | No | Sitemap sí | Una nota para mandarle a un prospecto sin promocionarla |
| `published` | Sí | Sí | Sí | Publicado |

Un `draft` no es una página oculta: no existe. Por eso para previsualizarlo hay
que cambiarlo a `unlisted` un rato (ver el flujo).

### Clusters y relacionados

El cluster agrupa posts del mismo tema. Al pie de cada post salen hasta tres
relacionados: primero los publicados del mismo cluster, y si no alcanzan, los
más nuevos. Lo que funciona es un post pilar por tema y varios satélites que
responden preguntas puntuales y lo linkean. Linkeá entre posts con la ruta
relativa (`/blog/otro-slug`); los links externos salen solos con `nofollow` y en
otra pestaña.

### Autor

Un autor con nombre, cargo, foto y LinkedIn (`sameAs`) en `blog.authors` es una
señal de que el post tiene un responsable verificable. Una persona real gana a
"Equipo".

### Video

Va en `video:` del frontmatter, **nunca como `<iframe>` en el Markdown**: el
sanitizador se lo come y no aparece nada. Con `video:`, la página dibuja el
reproductor y suma el marcado de VideoObject.

### Imágenes

En `public/blog/<slug>/`, y en el Markdown:

```markdown
![Tablero del turno noche con el costo por unidad](/blog/costo-real-por-unidad/tablero.png)
```

Siempre con `alt` que describa lo que muestra. PNG o JPG livianos (menos de 300
KB). Una captura del producto real gana a cualquier ilustración.

### Traducciones

- Mismo slug, distinto sufijo: `<slug>.es.md` y `<slug>.en.md`.
- El hreflang se declara **solo cuando existen los dos archivos** y ninguno es
  `draft`.
  Un alternate a una traducción que no existe invalida el set entero, así que
  el template lo resuelve solo: no hay que hacer nada.
- Traducir es reescribir para el lector del otro idioma, no pasar frase por
  frase. Los h2 tienen que ser las preguntas que ese lector busca.
- La nota de un idioma se puede publicar antes que la otra.

## El flujo

```bash
# 1. Escribir como borrador
#    content/blog/<slug>.es.md con status: draft

# 2. Leerlo como post: cambiar a status: unlisted SOLO en local
npm run dev
#    → http://localhost:3000/blog/<slug>   (o /en/blog/<slug>)
#    Revisar: tabla de contenido, tablas en 375 px, imágenes, video.
#    No commitear el unlisted si no se quiere publicar: unlisted es público.

# 3. Que lo lea el cliente antes de publicar. Nada sale sin eso.

# 4. Publicar
#    status: published (y date con la fecha de hoy)
npm run check            # typecheck, reglas del template (raya incluida) y build
git add content/blog public/blog && git commit -m "Post: <título corto>"
#    deploy (ver deploy-railway)

# 5. Avisarle a Bing (y a los asistentes que leen de Bing)
npm run indexnow -- https://<dominio>
```

`npm run indexnow` necesita la key en `public/<key>.txt` deployada antes (el
comentario de `scripts/indexnow.mjs` explica cómo crearla). Google no usa
IndexNow: le alcanza con el sitemap en Search Console (ver `seo-aeo`).

Al actualizar un post viejo de forma significativa: cambiar `updated`, no
`date`, y volver a correr `indexnow`.

## Antes de publicar

- [ ] La apertura contesta y la `## Respuesta rápida` está segunda.
- [ ] Cada h2 es una pregunta del lector, con "¿".
- [ ] Hay tabla si hay comparación.
- [ ] Hay una sección de límites o de lo que no funcionó.
- [ ] Cada número tiene fuente. Ningún analista citado como respaldo.
- [ ] Ninguna anécdota interna; todo al nivel del principio.
- [ ] `title` con la frase buscada al principio; `description` de 140 a 155
      caracteres.
- [ ] `cluster` y `author` existen en `site.config.ts`.
- [ ] El video va en `video:`, no en el cuerpo.
- [ ] El cliente lo leyó.
- [ ] `no-ai-slop-es` en modo detectar, sin hallazgos pendientes.
- [ ] `npm run check` pasa.
