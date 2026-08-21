---
name: landing-arquitectura
description: Qué secciones lleva una landing de conversión, en qué orden y por qué. Usar al definir la estructura de un sitio nuevo, o cuando hay que decidir si agregar, sacar o mover una sección.
---

# Arquitectura de una landing de conversión

El orden de las secciones es un argumento, no una lista. Cada sección contesta
la pregunta que el visitante se está haciendo en ese momento, y la que sigue
contesta la que aparece después de esa respuesta.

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

## Cuántas secciones

Menos, con contenido real, gana siempre. Cinco secciones sólidas convierten mejor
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
4. **Cada sección con `id`**, para que los anclas del nav funcionen.
5. **El contenido en el HTML inicial.** Los crawlers de IA no ejecutan
   JavaScript: si una sección se renderiza solo del lado del cliente, para ellos
   no existe. Las animaciones de entrada están bien porque solo cambian opacidad;
   el texto ya está en el HTML.

## Longitud de la página

No hay número correcto. La regla útil: la página termina cuando se respondieron
todas las preguntas del visitante, y ni una sección después.

Un servicio de USD 500 al mes necesita menos página que uno de USD 5.000. A más
riesgo percibido, más objeciones hay que responder antes del cierre.
