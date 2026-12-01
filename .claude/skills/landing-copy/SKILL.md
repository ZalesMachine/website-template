---
name: landing-copy
description: Cómo escribir el mensaje de una landing de conversión B2B, de la posición al copy de cada bloque, y cómo auditar el mensaje de un sitio que ya existe. Usar antes de llenar los `blocks` de site.config.ts, al rehacer el sitio de un cliente que ya tiene uno, o cuando una sección está escrita pero suena genérica y no se sabe por qué.
---

# El mensaje de una landing de conversión

La estructura sola no convierte. Lo que convierte es qué se dice en cada lugar.
Esta skill es el criterio para escribirlo, en el orden en que hay que trabajarlo:

1. Juntar el material del cliente.
2. Decidir la posición (antes de escribir una línea).
3. Si el cliente ya tiene sitio, auditarlo y conservar lo validado.
4. Escribir bloque por bloque, con las reglas de los números y de la prueba.
5. Pasada final contra el slop.

Todo el copy vive en `config/site.config.ts`, en `pages.<id>.blocks.<idioma>`:
una lista ordenada de bloques por idioma, cada uno con su `type` (los tipos
están en `config/blocks/*.ts`). Qué bloques van y en qué orden lo decide
`landing-arquitectura`. Esta skill decide qué dicen.

## 1. Qué pedirle al cliente

Sin esto, el sitio sale genérico siempre. El detalle de cómo pedirlo está en
`nuevo-cliente`; esta es la lista corta:

- [ ] **Grabaciones o notas de llamadas de venta.** De ahí salen los dolores y
      las objeciones con las palabras del comprador.
- [ ] **Números con fuente:** clientes, resultados, plazos, un antes y después.
      Cada uno con de dónde sale (ver la regla de los números).
- [ ] **Los mails que responde una y otra vez.** Son las FAQ, ya escritas.
- [ ] **Clientes que acepten aparecer con nombre**, para logos y testimonios.
- [ ] **El sitio actual y los materiales de venta** (deck, propuestas): ahí está
      el mensaje que ya validaron.
- [ ] **Los dos o tres competidores con los que lo comparan**, y qué le dicen
      los prospectos de ellos.
- [ ] **Qué no hacen y qué no pueden prometer todavía.**
- [ ] **Textos escritos por el cliente o el founder** (mails, posts de
      LinkedIn), para armar el perfil de voz con `voz-cliente`. Si el repo ya
      tiene `docs/voz.md`, leerlo antes de escribir.

## 2. Antes de escribir: la posición

Son preguntas que se contestan con el cliente y quedan por escrito en
`docs/posicionamiento.md` del repo del cliente. No se publican: sirven de
brújula. **Cada frase del sitio se tiene que poder rastrear hasta acá.** Si una
frase no sale de ninguna respuesta, sobra la frase o falta una respuesta.

### ¿En qué categoría compite, y en cuál le conviene competir?

La categoría decide contra quién lo comparan y con qué criterio. Una categoría
con cientos de jugadores es commodity: se gana por precio. Antes de escribir,
preguntate si el cliente puede salir de la suya y nombrar otra donde casi no
hay nadie.

| | Categoría actual | Categoría a la que se mueve |
|---|---|---|
| Qué vende | | |
| Cómo lo comparan | | |
| Quién más está | | |
| Qué pasa cuando su cliente crece | | |

No siempre conviene moverse. Pero hay que decidirlo, no heredarlo.

### El positioning statement

> **Para** [quién, específico] que [necesita qué], **[marca] es** [la
> categoría] que [el mecanismo]. **A diferencia de** [las alternativas reales],
> **te da** [lo que ninguna de ellas da]. **Y podés tenerlo** [las formas de
> contratarlo, si hay más de una].

Si no se puede completar con cosas verificables, todavía no alcanza para
escribir la home.

### ¿Cuál es la premisa y quién es el enemigo?

La premisa es la idea central en palabras del cliente ("acelera el
time-to-market"). El enemigo casi nunca es un competidor: es una forma de hacer
las cosas que el comprador reconoce ("empezar de cero", "enterarse a fin de
mes"). Un buen enemigo junta todas las alternativas en un solo problema.

### ¿Cuál es la promesa y cuál el mecanismo?

- **Promesa:** lo que el cliente obtiene, medible.
- **Mecanismo:** por qué el cliente puede prometerlo. Sin mecanismo, la promesa
  es un adjetivo.

Elegí también **el verbo**. Separá lo que se dice (el verbo que va en el copy),
lo que pasa (el resultado en palabras del comprador) y lo que se muestra (la
imagen que lo dice sin escribirlo). Un verbo coloquial puede funcionar en la
animación y sonar mal en el texto para un director de una empresa grande.

### Los tres "vs.": una línea para cada alternativa real

El comprador no compara contra el competidor que vos elegís: compara contra lo
que podría hacer en lugar de llamar al cliente. Casi siempre son tres: contratar
a alguien, contratar a otro proveedor, hacerlo solo (o no hacer nada).

| Alternativa | Lo que piensa el comprador | Nuestra línea |
|---|---|---|
| Contratar a alguien | | |
| Otro proveedor | | |
| Hacerlo solo o no hacer nada | | |

Cada línea concede lo que la alternativa tiene de cierto y dice qué le falta.
Estas líneas alimentan los diferenciales, la FAQ y los bloques `comparisonMatrix`
o `costComparison`.

### Jerarquía de mensaje: qué entiende en cada segundo

| Segundo | Entiende | Dónde |
|---|---|---|
| 3 | Qué es | h1 |
| 10 | Por qué es mejor | Bajada del hero y su visual |
| 20 | Que es verdad | Prueba bajo el CTA, logos |
| 40 | Que el problema es el suyo | `problem` |
| 60 | Qué hay adentro | `solution`, `services` |
| 90 | Por qué le gana a las alternativas | `differentials`, `comparisonMatrix` |
| 120 | Cómo lo contrata | `pricing`, `finalCta` |

Si el visitante se va a los 20 segundos, tiene que irse sabiendo las tres
primeras filas.

### ¿Qué prueba hay, y de qué nivel?

Cuatro niveles. **Ningún bloque va sin al menos uno.**

| Nivel | Qué es | Bloques |
|---|---|---|
| Quiénes | Clientes con nombre | `logos`, `clients`, prueba del hero |
| Cuánto | Números agregados | `stats`, prueba del hero |
| Casos | Un cliente, un resultado, un número | `cases`, `testimonials` |
| Pantallas reales | El producto o el entregable de verdad | `media`, `featureStack`, `beforeAfter` |

Cada número grande va donde habla de eso. Un número que describe una parte del
servicio va en el bloque de esa parte, no en el hero.

### ¿Cambia el mensaje según quién lee?

| Audiencia | Le duele | Énfasis | La frase |
|---|---|---|---|
| | | | |

Un founder y un director de una empresa grande compran lo mismo por motivos
distintos (velocidad contra riesgo y control). Si hay más de una audiencia, la
home le habla a la principal y las demás tienen su página o su bloque.

### Vocabulario: qué palabras sí y cuáles no

| Sí | No | Por qué |
|---|---|---|
| | | |

Se decide una vez y se respeta en todo el sitio. Un mismo concepto con tres
nombres se lee como tres conceptos.

### ¿Qué no puede decir todavía?

Lo que no está disponible, los números no auditados, los servicios que no
quieren vender. Por escrito, para que nadie lo ponga "porque sonaba bien".

### La prueba del párrafo

Escribí la home entera como un solo párrafo de seis a ocho oraciones, de la
posición a la forma de contratar. Si la página leída de arriba a abajo dice eso,
está bien escrita. Si no se puede escribir el párrafo, falta posición, no copy.

## 3. Si el cliente ya tiene sitio: auditar antes de reescribir

### El mensaje validado manda

Si el cliente ya tiene un sitio con un mensaje que su equipo eligió y defiende,
**ese mensaje es la base y no se reescribe.** Se conserva textual (titulares,
bajadas, nombres de producto, nombres de pasos) y el copy nuevo se escribe solo
donde el original no tenía nada. Reescribir lo validado porque "suena mejor" es
perder algo que costó tiempo y no ganar nada que el cliente vaya a aprobar.

En el config, marcá con un comentario lo que es textual del sitio original, para
que nadie lo "mejore" después. El único cambio permitido sin preguntar es el
estilo de la casa (la raya pasa a coma).

### El método de auditoría

1. **Leé lo que el sitio dice hoy y ponelo en una tabla.** Dónde (página,
   sección) y qué dice, textual. Muchas veces la conclusión es que no falta
   mensaje: el claim que el cliente quiere ya está escrito y falta volverlo
   literal.
2. **Escribí lo que NO se toca**, con el porqué: el h1 que ya funciona, un
   código de color que atraviesa el sitio, los precios publicados.
3. **Un solo movimiento de posicionamiento.** Una frase que diga qué cambia en
   el mensaje. Si hacen falta tres, todavía no está claro cuál es.
4. **Sección por sección:** una tabla con lo que hay hoy y el cambio. Lo
   descartado queda en la tabla con su motivo, para que no se vuelva a proponer.
5. **Lo visual se extiende, no se rediseña.** Si el sitio ya tiene un lenguaje
   visual, el cambio de mensaje se expresa con variantes de lo que existe.
6. **Orden de trabajo:** primero lo que es solo copy y no depende de ninguna
   decisión pendiente.

### Conocé la home del competidor

Antes de escribir, leé la home de los dos o tres competidores con los que lo
comparan. Anotá qué prometen, qué números muestran, si publican precio y qué
preguntas tienen en la FAQ. Sirve para tres cosas:

- **Que el hero no sea intercambiable** con el de ellos.
- **Decidir qué publicar.** Si nadie en la categoría publica precio, publicarlo
  es un diferencial; si el cliente decide no hacerlo, es una decisión
  consciente y no un olvido.
- **Ver las objeciones que el competidor ya contesta**, que son las que el
  comprador trae a la llamada.

## 4. Las reglas del copy

### Específico gana a impresionante

Ante la duda entre una frase que suena bien y una que dice un número, va la del
número. "Transformamos tu proceso comercial" suena mejor y no significa nada.
"De 2 a 4,75 reuniones por vendedor" suena peor y vende.

Test rápido: si un competidor puede copiar la frase tal cual y seguir siendo
cierta para él, la frase no está diciendo nada. "Equipo con experiencia",
"atención personalizada", "soluciones a medida" pasan ese test y por eso hay que
tirarlas.

### La regla de los números

**Cada número se audita cliente por cliente antes de publicarse.** Van a ser el
corazón del pitch y se los van a preguntar en una llamada. Un número que no se
sostiene ahí le cuesta al cliente el deal entero, no solo la frase.

- Cada número lleva su fuente anotada (en un comentario del config o en
  `docs/posicionamiento.md`).
- Si todavía no está confirmado, va con `placeholder: true` (en `stats` y en
  precios). Se dibuja atenuado en desarrollo y `npm run check` falla mientras
  quede alguno, así que no llega a producción por olvido.
- Con unidad y período: "+300 reuniones en 2025", no "+300 reuniones".
- Un número que alguien propone porque suena bien no entra hasta que tenga
  fuente.

### Nada de prueba inventada

- **Sin testimonios reales, no hay bloque `testimonials`.** Tres frases reales
  valen más que todo lo demás junto; inventarlas no es una opción, y "Juan P.,
  cliente satisfecho" es peor que no tener nada.
- **Sin logos reales, no hay bloque `logos`.** Con placeholders hace el daño
  exactamente inverso.
- **Fotos de stock y capturas de ejemplo**, marcadas con `TODO` para
  reemplazar. Una cara de stock la reconoce cualquiera que mire muchas
  landings.
- **Ninguna captura falsa del producto.** Es una promesa que la demo después
  tiene que cumplir. Si no hay pantallas reales, un dibujo del mecanismo sin
  texto adentro.

### No te contradigas

Cada bloque tiene que poder convivir con la posición. Si el pitch es "no hay
nada que integrar", no va un bloque de integraciones aunque sea lo que pone
cualquier SaaS en ese lugar: va otra cosa que argumente lo mismo (en el sitio
de un producto que analiza conversaciones, los criterios con que evalúa cada
una). Lo mismo con un
"próximamente" de algo que el cliente decidió no vender, o una garantía que la
FAQ después relativiza.

Antes de cerrar, leé la página buscando contradicciones entre bloques, entre la
página y la FAQ, y entre idiomas.

### El visual argumenta lo mismo que el texto

Un fondo, un ícono o una animación no son decoración: dicen algo, y tiene que
ser lo mismo que el texto.

- Si el titular dice que las marcas operan a ciegas, el fondo puede ser un
  sonar: el instrumento con el que se ve donde el ojo no llega.
- Si el producto detecta una venta perdida, que el visitante vea perderse la
  venta en la animación, no que lo lea en una etiqueta.
- Un ícono por idea, elegido por lo que dice la frase. Cuatro dolores con el
  mismo ícono se leen como uno.
- Si los nombres de los clientes son el argumento, se muestran quietos y
  legibles: un logo en movimiento no se lee.
- Tres tarjetas idénticas con un número arriba dicen lo correcto y no muestran
  nada.

## 5. Voz

- **Segunda persona.** Se le habla al lector, no de la empresa. "Vas a saber qué
  produjo cada turno" en vez de "brindamos visibilidad de producción".
- **Presente y voz activa.** "Instalamos" en vez de "se procede a la
  instalación".
- **Sin jerga interna.** El cliente no sabe qué es un "pipeline multicanal". Sabe
  qué es "reuniones agendadas".
- **Sin superlativos.** "El mejor", "líder", "revolucionario" son señales de que
  no hay nada concreto que decir. Si de verdad son líderes, el número lo dice
  mejor.
- **Frases cortas.** Si una frase necesita dos comas para respirar, son dos
  frases.
- **Preguntas con "¿" de apertura** en el sitio, siempre.
- **Sin raya (el guion largo).** Es el tic de puntuación que más delata un texto escrito por
  un modelo, y un sitio que parece generado por IA pierde credibilidad en el
  primer párrafo. Se reemplaza por lo que estaba haciendo: comas o paréntesis
  para un inciso, dos puntos o punto para un remate, "a" para un rango ("de 3 a
  10 personas"). Nunca por un " - " suelto. `npm run check` la rechaza en el
  config y en el blog.
- **Si el repo tiene `docs/voz.md`**, el copy suena a esa persona o empresa
  (ver `voz-cliente`). Cuando un hábito de la voz choca con estas reglas (la
  raya, el "¿"), ganan estas reglas.

## 6. Bloque por bloque

### Hero (`hero`)

Un visitante decide en cinco segundos si sigue leyendo. El hero tiene que
responder tres cosas en ese tiempo: qué hacés, para quién, y qué gana el lector.

El molde que funciona para servicios B2B:

> **Título:** el problema o el resultado, en las palabras del cliente
> **Bajada:** qué hacés y qué gana, en dos frases
> **CTA:** el paso siguiente, con el compromiso más bajo posible
> **Prueba:** dos o tres números concretos

Dos títulos que funcionan mejor que la descripción del servicio:

- **La tensión reconocible:** "Tu planta genera datos todos los días. Nadie los
  está mirando." El lector se reconoce y sigue.
- **El resultado con número:** "De 2 a 4,75 reuniones por vendedor, sin sumar
  gente."

Lo que no funciona: describir la categoría. "Somos una agencia de marketing
digital" no le da al lector ninguna razón para seguir. La excepción es cuando la
categoría es nueva y moverse a ella es la posición: ahí nombrarla es el mensaje.

Un mismo mensaje puede necesitar el orden invertido según quién llega: en la
home, donde ya saben quién es el cliente, la autoridad va primero; en un
anuncio, donde nadie lo conoce, primero se nombra al comprador.

**Un solo CTA principal.** Dos CTA del mismo peso reparten los clicks entre los
dos y bajan la conversión total. Si hace falta un segundo, va visualmente
subordinado.

### Problema (`problem`)

Objetivo: que el lector piense "esto me pasa a mí".

**De dónde salen los dolores:** de llamadas de venta, de mails de clientes, de
reviews de la competencia. No de la cabeza del que escribe. Un dolor redactado
por marketing suena a marketing y no genera reconocimiento.

Escribilos como los diría el cliente:

- Mal: "Falta de visibilidad en los procesos productivos"
- Bien: "El costo real por unidad se sabe a fin de mes, cuando ya no se puede
  corregir nada"

Entre cuatro y seis. Con más, se diluye y nadie los lee todos.

### Diferenciales (`differentials`)

La pregunta que el lector se está haciendo acá es "¿y por qué vos?".

**Filtro:** si un competidor lo puede copiar en una semana, es una
característica, no un diferencial. Un diferencial real suele ser una decisión
estructural: cómo cobrás, qué incluís que otros cobran aparte, qué te animás a
garantizar, cómo está armado el equipo.

Los que casi siempre funcionan porque son verificables y cuestan copiar:

- **Lo que incluís y otros cobran aparte** ("el hardware va en el abono")
- **Un plazo comprometido** ("operativo en 3 semanas")
- **Lo que no hacés** ("no reemplazamos tu ERP"), que si son varias cosas
  merece un bloque `limits`
- **Cómo te hacés responsable** ("si a los 90 días tu equipo no lo usa, no
  cumplimos"), que si es fuerte merece su propio bloque `guarantee`

Ese último es el más fuerte y el que menos se usa: asumir un riesgo concreto
comunica confianza de una forma que ningún adjetivo puede.

### Solución (`solution`, `process`)

Tres capas o etapas. Tres es lo que una persona retiene después de leer una vez,
y el objetivo es que pueda repetirlo en la reunión interna donde deciden.

Cada capa: qué es, y qué cambia para el cliente. No cómo funciona por dentro.

### Servicios (`services`)

Qué está comprando exactamente. Se confunde con Solución: Solución explica el
método, Servicios explica la unidad comprable. Alguien puede entender el método
y seguir sin saber qué contrata.

### Comparación (`comparisonMatrix`, `costComparison`)

Es donde van los tres "vs.". Las filas son los criterios con los que el
comprador decide, no los que favorecen al cliente: una matriz donde el cliente
gana en todas las filas no se cree. Cada celda, verificable.

### Precios (`pricing`)

**Publicarlos.** El argumento en contra es "así podemos negociar"; en la práctica
esconder el precio llena la agenda de reuniones con gente que no puede pagarlo.
Publicarlo filtra: el que llega a la call ya sabe el número y la conversación
arranca en el valor.

Si es variable, un "desde" o un rango. Evitar "consultar": comunica que el precio
depende de quién pregunta.

Si hay dos formas de contratar (que lo opere el proveedor o que lo opere el
comprador), cada tarjeta dice qué le exige al comprador, no solo cuánto cuesta.
Que cada uno se autoseleccione con honestidad evita el cliente que se va en el
mes dos.

Poner nota de vigencia. Un precio sin fecha es una promesa que en seis meses no
se va a poder cumplir.

### Testimonios (`testimonials`)

Textuales, con nombre, cargo y empresa. Lo que los hace creíbles es que se
puedan verificar: alguien podría buscar a esa persona y preguntarle.

- Un testimonio editado para que suene bien suena escrito por la agencia.
- Los mejores traen un número: "bajamos el scrap 18% en el primer trimestre".
- Sin testimonios reales, el bloque no va (ver "Nada de prueba inventada").

### FAQ (`faq`)

La sección con mejor relación esfuerzo/resultado, por dos razones: resuelve
objeciones que hoy se contestan por mail una por una, y es el formato que los
asistentes de IA citan cuando alguien pregunta por el rubro.

**Incluir las incómodas.** Precio, plazos, qué pasa si no funciona, qué no
hacen, con qué no se comparan bien. Una FAQ que solo tiene preguntas cómodas se
lee como folleto y no responde nada de lo que realmente frena la decisión.

La primera oración de cada respuesta contesta la pregunta. El contexto va
después.

Las respuestas legales (grabación, datos personales, contratos) las confirma el
cliente antes de publicar: son afirmaciones públicas y cambian por país.

Sacar las preguntas de los mails que el cliente ya respondió veinte veces.

### Cierre (`finalCta`, `ctaBand`)

Bajar el compromiso, no subir la presión. "Pedí un diagnóstico de 15 minutos"
convierte más que "Contratá ahora", porque el lector todavía está evaluando. Si
el primer paso no tiene costo, decirlo.

Revisar que el link del CTA exista. Es el botón más importante de la página.

## 7. Errores que aparecen en casi todos los primeros borradores

1. **Hablar de la empresa en vez del cliente.** Contar las veces que aparece
   "nosotros" contra "vos". Si gana "nosotros", hay que reescribir.
2. **Adjetivos sin respaldo.** Cada "rápido", "eficiente", "innovador" o se
   convierte en número o se borra.
3. **Rellenar bloques.** Un bloque sin nada real que decir se saca de los
   `blocks` de la página. Se nota cuando está de relleno.
4. **Jerga del rubro.** El que decide muchas veces no es el técnico.
5. **CTA vago.** "Contactanos" es peor que "Pedí un diagnóstico": el segundo
   dice qué va a pasar después del click.
6. **Reescribir lo que el cliente ya validó.** Ver la sección 3.
7. **Un número sin fuente.** Ver la regla de los números.

## 8. Pasada final

Antes de dar el copy por terminado:

1. Correr `no-ai-slop-es` en modo detectar sobre el hero, los títulos de cada
   bloque, la FAQ y el cierre. Arreglar lo que marque.
2. Leer la página entera de corrido y hacer la prueba del párrafo.
3. `npm run check`: falla si queda una raya, un `placeholder: true` o un resto
   del ejemplo (Vertio).
