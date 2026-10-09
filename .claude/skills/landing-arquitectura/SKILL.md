---
name: landing-arquitectura
description: Qué bloques lleva una landing de conversión, en qué orden y por qué; cómo se arma un sitio de varias páginas y una landing de campaña. Usar al definir la estructura de un sitio nuevo, o cuando hay que decidir si agregar, sacar o mover un bloque.
---

# Arquitectura de una landing de conversión

El orden de los bloques es un argumento, no una lista. Cada bloque contesta la
pregunta que el visitante se está haciendo en ese momento, y el que sigue
contesta la que aparece después de esa respuesta.

En el template, una página es `pages.<id>.blocks.<idioma>`: un array de bloques
en orden. Para ver cómo se ve cada uno, `/catalogo`; para sus campos, la skill
`bloques`.

## El orden por defecto y por qué

| # | Sección | La pregunta que responde |
|---|---------|--------------------------|
| 1 | Hero | ¿Qué es esto y me sirve? |
| 2 | Logos | ¿Es serio? |
| 3 | Problema | ¿Entienden mi situación? |
| 4 | Diferenciales | ¿Y por qué ellos? |
| 5 | Solución | ¿Cómo funciona? |
| 6 | Servicios | ¿Qué estoy comprando? |
| 7 | Precios | ¿Cuánto sale? |
| 8 | Testimonios | ¿A alguien le funcionó? |
| 9 | FAQ | ¿Qué me falta saber para decidir? |
| 10 | Cierre | Listo, ¿qué hago? |

Tres decisiones de ese orden que valen la pena entender:

**Logos apenas debajo del hero.** Es la respuesta más rápida a "¿esto es
serio?", y esa pregunta aparece antes que cualquier otra. Un logo reconocible
responde en menos tiempo que tres párrafos. Si no hay logos que mostrar, la
sección se saca: con placeholders hace el daño exactamente inverso.

**Problema antes de Solución.** Alguien que no siente el problema no puede
valorar la solución. Invertir estas dos es el error más común y el que más cuesta
en conversión.

**Diferenciales antes de Solución.** Es el orden menos intuitivo. Cuando el
visitante termina de reconocer el problema, la pregunta que aparece no es "cómo
lo resuelven" sino "por qué ustedes". Contestar eso ahí lo mantiene leyendo el
resto. Si primero se explica el método, el visitante todavía no tiene motivo para
que le importe.

## Dónde va cada bloque extra

Los diez de arriba son la columna vertebral. El resto se inserta donde contesta
una pregunta que el visitante ya se está haciendo:

| Bloque | Dónde | Cuándo usarlo |
|---|---|---|
| `stats` | Después de diferenciales, o en el hero como `proof` | Hay números verificables y los competidores solo tienen adjetivos |
| `criteria` | Después de solución | El producto mide, evalúa o conecta varias cosas, y conviene verlas convergiendo en la marca |
| `process` | Después de solución o antes de precios | La duda es "¿qué pasa después de que firmo?" |
| `featureStack` | Después de solución | La oferta son piezas concretas, cada una con un dato que la prueba |
| `useCases` | Antes de servicios | El comprador piensa en resultados, no en componentes |
| `beforeAfter` | Después del problema | Se puede mostrar el artefacto malo al lado del bueno (un reporte, un mail) |
| `media` | Después de solución | Lo que se vende se puede mostrar funcionando |
| `comparisonMatrix` | Antes de precios | El comprador compara contra otras formas de resolverlo (hacerlo en casa, una consultora, un software) |
| `costComparison` | Antes o después de precios | La objeción es "lo hago con gente propia" |
| `guarantee` | Inmediatamente después de precios | Hay una garantía que va en el contrato y el rubro ya se quemó con promesas |
| `limits` | Antes de la FAQ | Hay una pregunta incómoda sobre el alcance: primero lo que se gana, después los límites |
| `cases` | Después de diferenciales o antes de precios | Hay casos con un número que cambió (un testimonio dice que gusta; un caso dice qué cambió) |
| `clients` | Más abajo que los logos, después de explicar qué se vende | Un muro de clientes conocidos responde "¿quién más confía en esto?" |
| `ctaBand` | Entre dos bloques largos | Retoma lo que se acaba de leer con una acción. Nunca el mismo texto que otro CTA |
| `videos` | Cerca del final | Hay videos que muestran el trabajo de verdad |
| `team`, `offices`, `contact`, `channels`, `catalog`, `prose` | Páginas internas | Ver "Sitio de varias páginas" |

## Cuándo cambiar el orden

**Precios más arriba (después de Diferenciales)** cuando el precio es una ventaja
competitiva clara o cuando el rubro tiene fama de opaco. Poner el número temprano
en un mercado donde nadie lo publica genera confianza inmediata.

**Sin Precios** cuando de verdad todo es a medida y los rangos son enormes.
Reemplazar por una sección de "cómo cotizamos" que explique el criterio: eso da
casi toda la confianza que daría el número.

**Testimonios más arriba** cuando el negocio es nuevo y todo depende de la prueba
social, o cuando hay un testimonio de un cliente muy reconocible.

**Sin Problema** cuando el visitante llega desde una búsqueda muy específica y ya
sabe lo que quiere. Alguien que buscó "software de gestión para metalúrgicas" no
necesita que le expliquen su problema.

## Sitio de varias páginas

Cuando el cliente tiene varias líneas de negocio o necesita páginas de
referencia (un cliente), cada página es una entrada en `pages` con su
propio `path` por idioma y sus bloques. No se crean archivos.

- **Home**: la landing de arriba, con `catalog` en variante `cards` como índice
  de las líneas, cada tarjeta linkeando a su página.
- **Página por línea**: hero corto, `catalog` en variante `full`, casos o
  testimonios de esa línea, FAQ propia, cierre.
- **Quiénes somos**: `team`, `offices`, `stats`.
- **Contacto**: `contact` (y `channels` si hay soporte o reclamos).
- **Privacidad y términos**: `prose`, con fecha de vigencia.

Contacto y privacidad no son trámite: son las páginas de confianza que los
evaluadores de calidad y los agentes de IA buscan para decidir si detrás del
sitio hay una empresa real. Van en el pie (`footerNav`).

## Landing de campaña

Una landing de pauta, de evento o de un mail:

```ts
'feria-2026': {
  path: { es: 'feria-2026', en: 'fair-2026' },
  noindex: true,                // fuera de Google, del sitemap y de llms.txt
  header: { nav: false },       // solo logo y CTA: no abrir salidas
  utm: { source: 'feria', medium: 'qr', campaign: 'feria-industrial-2026' },
  blocks: { ... },              // CTAs con track: true llevan los UTM solos
}
```

- **Corta.** Hero que retoma el mensaje del anuncio con las mismas palabras,
  una o dos pruebas, el CTA, y un cierre. El que llega ya hizo click: no hay que
  convencerlo de que el problema existe.
- **Un solo CTA**, repetido. Sin nav ni pie con links, cada salida es una
  conversión menos.
- **`eyebrow` del hero** = el canal ("Feria Industrial 2026", "Del newsletter de
  octubre"): confirma que llegó al lugar correcto.
- Si el sitio entero es de campañas, `seo.noindex: true`.

## Cuántos bloques

Menos, con contenido real, gana siempre. Cinco bloques sólidos convierten mejor
que diez donde tres son relleno, porque el relleno se nota y contamina la
credibilidad de las que sí tenían algo que decir.

El mínimo viable de una landing que convierte: **Hero, Problema, Diferenciales,
Precios, Cierre.** Todo lo demás es refuerzo.

## Reglas técnicas de estructura

Son las que afectan SEO y accesibilidad, y las que más fácil se rompen:

1. **Un solo `<h1>` por página**, y es el del hero. Dos h1 le dan a Google dos
   temas principales y no elige bien.
2. **Cada sección un `<h2>`.** El h2 tiene que decir de qué es la sección: es
   parte del esquema que Google y los asistentes de IA usan para entender la
   página.
3. **Sin saltar niveles.** h1, h2, h3. Nunca un h2 seguido de un h4.
4. **Cada bloque con `id`** (por defecto, su `type`). Si una página repite un
   tipo de bloque, darle un `id` distinto a cada uno: dos iguales rompen las
   anclas del nav. El hero tiene que conservar `id: 'hero'` (o no llevar id):
   la barra de CTA en mobile lo usa para saber cuándo aparecer.
5. **Una sola FAQ por página en el schema**: si hay dos bloques `faq`, el
   template junta las preguntas en un FAQPage. No hace falta hacer nada, pero
   no poner la misma pregunta en los dos.
6. **El contenido en el HTML inicial.** Los crawlers de IA no ejecutan
   JavaScript: si una sección se renderiza solo del lado del cliente, para ellos
   no existe. Las animaciones de entrada están bien porque solo cambian opacidad;
   el texto ya está en el HTML.

## Longitud de la página

No hay número correcto. La regla útil: la página termina cuando se respondieron
todas las preguntas del visitante, y ni una sección después.

Un servicio de USD 500 al mes necesita menos página que uno de USD 5.000. A más
riesgo percibido, más objeciones hay que responder antes del cierre.
