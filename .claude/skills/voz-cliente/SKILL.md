---
name: voz-cliente
description: Método para armar el perfil de voz de un cliente o de su founder a partir de lo que escribió de verdad (corpus, números, aperturas, cierres, vocabulario, lo que no es su voz), y dejarlo en docs/voz.md para que el copy del sitio y del blog suene a esa persona. Usar al arrancar un cliente que tiene una voz reconocible, cuando el copy está bien pero "no suena a nosotros", o antes de escribir posts firmados por una persona.
---

# El perfil de voz de un cliente

Un sitio puede tener el mensaje correcto y sonar a cualquiera. El perfil de voz
es lo que evita eso: un documento que describe cómo escribe una persona (o una
empresa) con la precisión suficiente para que otro, o un modelo, escriba como
ella sin preguntarle.

**Se arma con lo que la persona escribió, no con lo que dice de cómo escribe.**
"Somos cercanos y directos" no sirve para nada. "La mitad de sus mails tiene
menos de 34 palabras y cierra 4 de cada 10 con 'abrazo'" sí.

El resultado se guarda en `docs/voz.md` del repo del cliente, con la plantilla
de abajo.

## Cuándo vale la pena

- El cliente es una persona o un founder con presencia propia (LinkedIn, newsletter).
- El blog va a ir firmado por alguien.
- El cliente leyó el primer borrador y dijo "está bien pero no suena a
  nosotros".

Para una empresa sin una voz individual, el mismo método sirve con el corpus de
su equipo comercial (llamadas, propuestas, mails a clientes).

## 1. Juntar el corpus

Lo que escribió la persona, a mano, para gente real:

| Fuente | Cómo pedirla | Qué aporta |
|---|---|---|
| Mails enviados | Export de Gmail (Takeout) o una selección de 50 a 100 | Registro con clientes y prospectos, aperturas, cierres |
| Mensajes de Slack o WhatsApp | Export del canal o del chat | Cómo habla cuando no se cuida: el ritmo real |
| Posts de LinkedIn | Export de datos de LinkedIn, o copiar los últimos 20 | Cómo escribe para una audiencia |
| Transcripciones de llamadas | Fireflies, Gong, Meet | Cómo explica el producto en voz alta. La mejor fuente para el sitio |
| Propuestas y decks | Los que mandó él | Cómo vende por escrito |

**Mínimo:** 30 a 50 piezas. Con menos, los números no dicen nada. Lo ideal son
cientos.

**Qué se saca del corpus antes de analizar:**

- Respuestas automáticas, plantillas y duplicados.
- **Texto pegado de un modelo de IA.** Lo delata la raya, el "no X, sino Y" o
  que la persona lo aclare ("le pregunté a Claude y me dijo"). Ese texto va
  aparte, como ejemplo de lo que no es su voz.
- Lo que escribió otro con su nombre (un asistente, la agencia anterior, notas
  automáticas de reunión).
- El otro idioma, si el perfil es para uno solo.

Anotá de dónde sale el corpus, cuántas piezas y de qué período. Va al principio
del perfil.

**Privacidad:** el corpus no entra al repo. En `docs/voz.md` van citas cortas,
y los nombres de terceros se cambian por el rol ("un cliente de retail").

## 2. Medir

Los números son lo que permite detectar después si un texto es suyo o no. Los
que más discriminan:

| Qué medir | Por qué |
|---|---|
| Largo típico por pieza (mediana y el 90%) | Si escribe corto, un hero de tres líneas no es él |
| Largo de oración | Separa al que escribe en frases cortas del que encadena |
| Uso de "¿" y "¡" de apertura | Muchos no los ponen al escribir rápido |
| Porcentaje de piezas con "?" y con "!" | Pregunta mucho, exclama mucho |
| Cómo termina (punto, signo, nada) | |
| Emojis | |
| Sus cierres más repetidos, en % | Su firma emocional |
| Persona gramatical (vos, tú, usted; yo o nosotros) | |

Para contar, un script corto alcanza: separá el corpus en piezas (una por
bloque) y contá palabras, signos y aperturas. No hace falta precisión de
laboratorio; hace falta que el número sea real.

## 3. Leer y anotar

Con los números a la vista, leé el corpus buscando estas cosas. Cada una con
**citas textuales**, con sus errores.

- **Aperturas:** cómo arranca un mail, un post, un mensaje. Y cómo **no**
  arranca nunca.
- **Cierres:** cómo termina. Y cómo no termina nunca.
- **Cómo propone, cómo pide, cómo duda.** Es el rasgo más personal y el que peor
  imita un modelo. ¿Dicta ("hay que", "conviene") o propone en condicional
  ("haría", "le diría")? ¿Admite lo que no sabe? ¿Cómo reconoce al otro?
- **Forma:** signos, exclamaciones, mayúsculas para enfatizar, listas, formato
  de los números (1.061, 4,2%, USD 2.000/mes).
- **Vocabulario que sí usa**, la jerga que mete sin comillas, y **lo que no
  aparece nunca** (esta lista es oro: es la lista de palabras prohibidas en su
  copy).
- **Estructuras que repite:** cómo manda una propuesta, cómo explica el
  producto, cómo cuenta un caso.
- **Registro según a quién le escribe:** prospecto, cliente, equipo, público.

## 4. Separar lo que no es su voz

Dos listas distintas:

- **Lo que no es él:** el texto de IA o de terceros que salió del corpus, al
  lado de un texto suyo sobre lo mismo. La comparación enseña más que cualquier
  regla.
- **Lo que no hay que copiar de sus propios textos:** hábitos reales que en un
  sitio quedan mal. Los typos y abreviaturas (no se fabrican), las frases de
  folleto que usa cuando vende y no cuando explica, los gerundios en cadena.
  Casi siempre la persona escribe mejor cuando cuenta un caso concreto que
  cuando "vende": copiá lo primero.

## 5. Resolver los choques con las reglas de la casa

La voz de la persona puede chocar con las reglas del sitio. En la web ganan las
reglas:

| Regla de la casa | Si la persona... | En el sitio |
|---|---|---|
| Sin raya (guion largo) | La usa | Sin raya |
| "¿" y "¡" de apertura | No los pone | Se ponen |
| Sin typos | Escribe rápido | Corregido, sin pulir el ritmo |
| Segunda persona, al lector | Habla de "nosotros" | Al lector |
| `no-ai-slop-es` | Usa listas negativas o contrastes "no X, sino Y" | Se cortan |

Dejá la tabla en el perfil, con lo que se decidió en cada caso.

## 6. Escribir el perfil y probarlo

Completá la plantilla. Después la prueba de verdad: escribí con el perfil tres
piezas (un hero, una respuesta de FAQ, un párrafo de blog) y mostráselas al
cliente sin decirle cuál es la original. Si no distingue, el perfil funciona.
Si corrige algo, la corrección va al perfil.

## Cómo lo usan las otras skills

**`landing-copy`:**

- El vocabulario sí/no del perfil alimenta la tabla de vocabulario de la
  posición.
- Lo que nunca dice es lista prohibida para todo el sitio.
- El hero y la bajada tienen que ser algo que la persona diría en voz alta en
  una llamada. Las transcripciones son la mejor fuente.
- Las respuestas de la FAQ contestan como ella contesta (si propone en
  condicional, la FAQ también: "¿Por dónde empezar? Empezaría por una planta, no
  por todas").
- El registro del sitio es el de "público" o "prospecto", no el de Slack.

**`blog-post`:**

- Si el post va firmado por la persona, la voz pesa más que en el sitio:
  aperturas, la forma de dudar y de admitir lo que no salió, sus estructuras.
- Si va firmado por "Equipo", se usa la voz de la empresa.

**`no-ai-slop-es`:** antes de editar, leé el perfil. Es lo que dice qué rasgos
conservar aunque parezcan raros.

## Antes y después

Un founder cuyo corpus muestra que propone en condicional, admite lo que no
sabe, nunca dice "solución integral" y siempre da el número con período:

| Genérico | Con su voz |
|---|---|
| "Ofrecemos una solución integral para optimizar tu producción." | "Te instalamos la capa de datos en tres semanas, sin tocar tu ERP." |
| "¿Es necesario cambiar el ERP? No, nuestra plataforma se integra con todos los sistemas." | "¿Hay que cambiar el ERP? No. Leemos lo que ya carga tu equipo. Si tu ERP no exporta nada, te lo decimos en el diagnóstico y no avanzamos." |
| "Contamos con amplia experiencia en el sector industrial." | "Lo instalamos en más de 40 plantas desde 2023. En dos no funcionó, y las dos tenían el mismo problema: nadie miraba el tablero." |

(Ejemplo ilustrativo con la empresa ficticia del template.)

## Plantilla de `docs/voz.md`

```markdown
# Cómo escribe [nombre]

Sale de [fuentes] entre [fecha] y [fecha]: [N] mails, [N] mensajes, [N] posts,
[N] llamadas. Quedaron afuera: [respuestas automáticas, texto de IA, lo que
escribió otro, el otro idioma].

Sirve para: [copy del sitio, posts firmados, respuestas de FAQ].

## En cinco líneas

1. **[Rasgo].** [Con el dato que lo prueba.]
2.
3.
4.
5.

## Los números

| | [Fuente 1] | [Fuente 2] |
|---|---|---|
| Mitad de las piezas con menos de | palabras | palabras |
| 9 de cada 10, menos de | palabras | palabras |
| Largo típico de oración | palabras | palabras |
| Usa "¿" de apertura | % | % |
| Tiene "?" | % | % |
| Tiene "!" | % | % |
| Emojis | % | % |
| Cierre más repetido | "..." (%) | |

Con esto alcanza para detectar un texto que no es suyo: [la regla corta].

## Registro según a quién le escribe

| A quién | Cómo suena | Ejemplo real |
|---|---|---|
| Prospecto | | |
| Cliente | | |
| Público (LinkedIn, sitio) | | |
| Equipo | | |

## Aperturas

- [Cita textual]

Nunca abre con: [...]

## Cierres

- [Cita textual]

Nunca cierra con: [...]

## Cómo propone, cómo pide, cómo duda

- [Rasgo, con citas]

## Forma

- **Signos:**
- **Mayúsculas y énfasis:**
- **Listas:**
- **Números:** [formato, unidad, período]
- **Emojis:**

## Vocabulario

**Lo que sí usa:**

**Jerga que usa sin comillas:**

**Lo que no aparece nunca:**

## Estructuras que repite

### [Cómo explica el producto]

> [Cita textual]

### [Cómo cuenta un caso]

> [Cita textual]

## Lo que no es su voz

| Suyo | No suyo (IA o terceros) |
|---|---|
| | |

Lo que delata al texto que no es suyo:

-

## Qué no copiar de sus propios textos

-

## Dónde choca con las reglas de la casa

| Tema | La regla dice | [Nombre] hace | Qué se hace en el sitio |
|---|---|---|---|
| Raya | Nunca | | Nunca |
| "¿" de apertura | Siempre | | Siempre |
| | | | |

## Prueba final: ¿lo diría [nombre]?

1. ¿Se puede decir en la mitad de líneas?
2. ¿Hay un número, un nombre o un hecho, o solo adjetivos?
3. ¿Propone como [nombre] o dicta?
4. ¿Tiene alguna palabra de "lo que no aparece nunca"?
5. Leído en voz alta, ¿suena a [nombre] en una llamada o a un folleto?
```
