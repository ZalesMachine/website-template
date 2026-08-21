---
name: seo-aeo
description: Qué está resuelto en el template, qué hay que hacer por cliente y qué prácticas de SEO/AEO ya no aplican. Usar al lanzar un sitio, al auditar uno existente, o cuando alguien propone una táctica de SEO y hay que evaluar si sigue vigente.
---

# SEO y AEO

Dos canales distintos que se optimizan casi igual:

- **SEO**: aparecer en el buscador.
- **AEO**: ser la fuente que un asistente de IA cita cuando alguien pregunta por
  el rubro. Es el canal que crece, y para un negocio de servicios ya trae leads.

La buena noticia es que casi todo lo que sirve para uno sirve para el otro. Las
diferencias están abajo.

## Ya resuelto en el template

No hay que hacer nada de esto, pero sí conviene saber que está y por qué, para
no romperlo:

| Qué | Dónde | Por qué importa |
|-----|-------|-----------------|
| `metadataBase` | `lib/seo.ts` | Sin esto Next emite canonicals relativos, que Google ignora |
| Canonical por página e idioma | `lib/seo.ts` | Sin canonical, Google elige él cuál es la URL principal, y suele elegir mal |
| hreflang con auto-referencia | `lib/seo.ts`, `app/sitemap.ts` | Un alternate roto invalida el set completo, no solo esa entrada |
| OpenGraph y Twitter Card | `lib/seo.ts` | Decide si el link compartido muestra imagen o un rectángulo vacío |
| Organization JSON-LD | `lib/seo.ts` | Es la base de la entidad: quién sos, para Google y para los modelos |
| FAQPage JSON-LD | `components/sections/Faq.tsx` | El formato que los asistentes citan |
| `robots.txt` y `sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` | |
| Fix del bug de metadata de Next | `next.config.ts` | Ver abajo, es crítico |
| Un solo h1, jerarquía correcta | Componentes de sección | |
| Escapado del JSON-LD | `lib/seo.ts` | Es un vector de XSS real, no teórico |

### El bug de Next que hay que conocer

Desde Next 15.2 hay una regresión en el streaming de metadata: a los bots les
puede llegar el HTML **sin** el canonical ni el title. El síntoma es cruel,
porque en el navegador todo se ve perfecto y solo Googlebot recibe la página
incompleta.

Se mitiga con `htmlLimitedBots: /.*/` en `next.config.ts`, que ya está puesto.
**No borrar esa línea** pensando que es innecesaria.

## Lo que hay que hacer por cliente

### En el config

- [ ] `seo.title` distinto por idioma, y distinto del h1. Repetir el h1 en el
      title desperdicia el único lugar donde se pueden cubrir búsquedas que el
      h1 no cubre.
- [ ] `seo.description` distinta por idioma. No es un factor de ranking, pero sí
      decide el click cuando el resultado ya apareció.
- [ ] `brand.domain` con el host canónico definitivo, **con o sin www según lo
      que se vaya a usar de verdad**. Mezclar los dos parte la autoridad en dos.
- [ ] `brand.social` completo: alimenta `sameAs`, que es lo que le confirma a
      Google que la entidad del sitio y la de LinkedIn son la misma.
- [ ] `seo.schemaType`: `Organization` salvo que el cliente tenga local físico
      con dirección y horarios. Poner `LocalBusiness` sin local es declarar algo
      falso.

### Assets

- [ ] `public/og/og-image.png` de 1200x630. Sin esto el link compartido en
      WhatsApp o LinkedIn no muestra nada, y en canales sociales eso mata el
      click.
- [ ] Alt text en toda imagen con contenido. Las decorativas llevan `alt=""`,
      que es correcto y distinto de no ponerlo.
- [ ] Favicon.

### Después del deploy (lo hace el cliente o vos con su cuenta)

- [ ] Verificar la propiedad en Google Search Console. **Verificar el dominio
      completo, no la URL**: cubre http, https, con y sin www de una sola vez.
- [ ] Enviar el sitemap en Search Console.
- [ ] Si el sitio reemplaza a uno anterior: mapear **cada URL indexada** del
      viejo a un 301 en `next.config.ts`. Esto es lo más importante de todo un
      relanzamiento y lo que más se olvida. Sin los 301 se pierde la autoridad
      acumulada y el sitio arranca de cero.
- [ ] Google Analytics o el analytics que use el cliente.

### Cadenas de redirects

Si hay dominios viejos, que cada URL llegue al destino final **en un solo salto**.
Una cadena (viejo → intermedio → final) diluye autoridad y tarda mucho más en
consolidar. Vale la pena revisar los 301 con `curl -I` uno por uno.

## Prácticas que ya no aplican

Esta lista existe porque son cosas que se siguen recomendando en artículos y en
auditorías, y hacerlas es perder tiempo:

- **Rich result de FAQ**: Google lo restringió y prácticamente no muestra más el
  desplegable en resultados. El schema se sigue poniendo, pero por AEO, no por
  las estrellitas. Si alguien promete "vamos a conseguir el rich snippet de FAQ",
  está vendiendo algo que ya no existe.
- **HowTo schema**: retirado.
- **Speakable**: nunca salió de un piloto muy chico.
- **`llms.txt`**: Google confirmó que no lo usa. Ponerlo no hace daño y algún
  otro consumidor puede leerlo, pero no es una palanca de SEO.
- **Objetivos de cantidad de palabras**: escribir para llegar a 1.500 palabras
  produce exactamente el contenido inflado que los sistemas de calidad detectan.
- **Densidad de keyword**: no existe como factor desde hace años. Escribir para
  el lector y usar el término del cliente donde corresponde alcanza.
- **Meta keywords**: no se usa desde 2009.

## Lo específico de AEO

Lo que hace que un asistente de IA cite el sitio:

1. **El contenido tiene que estar en el HTML inicial.** Los crawlers de IA no
   ejecutan JavaScript. Una sección que se renderiza del lado del cliente, para
   ellos no existe. El template usa server components justamente por esto.
2. **Formato pregunta/respuesta.** Es el formato que se cita más fácil, y por eso
   la FAQ pesa más para AEO que para SEO.
3. **Datos concretos y atribuibles.** Un modelo cita mejor "3 semanas de
   implementación" que "implementación rápida", porque lo primero es una
   afirmación verificable.
4. **Vigencia explícita.** Poner la fecha de los precios y de los datos ayuda a
   que un modelo sepa si la información sigue siendo válida.
5. **Entidad clara.** Organization con `sameAs` a los perfiles reales es lo que
   permite conectar el sitio con la empresa como entidad.
6. **No bloquear los crawlers de IA** en `robots.txt`. Para un negocio de
   servicios, ser citado es adquisición.

## Auditar un sitio existente

En este orden, que es de mayor a menor impacto:

1. ¿Hay un solo h1? ¿La jerarquía de headings salta niveles?
2. ¿El canonical está y apunta al lugar correcto?
3. ¿El title es único por página?
4. ¿El contenido está en el HTML inicial? (`curl` la página y buscar el texto)
5. ¿Hay 301 desde todas las URLs viejas indexadas?
6. ¿Existe la imagen de OG?
7. ¿El JSON-LD valida? (Rich Results Test de Google)
8. ¿El sitio no tiene scroll horizontal en 375px?

Los puntos 1 a 5 son donde está el 90% del problema en casi todos los sitios.
