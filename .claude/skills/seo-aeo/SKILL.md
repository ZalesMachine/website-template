---
name: seo-aeo
description: Qué SEO y AEO ya resuelve el template, qué hay que completar por cliente antes de lanzar y qué prácticas ya no aplican. Usar al lanzar un sitio, al auditar uno, al sumar páginas o posts, o cuando alguien propone una táctica de SEO y hay que evaluar si sigue vigente.
---

# SEO y AEO

Dos canales que se optimizan casi igual:

- **SEO**: aparecer en el buscador.
- **AEO**: ser la fuente que un asistente de IA cita cuando alguien pregunta por
  el rubro. Es el canal que crece, y para un negocio de servicios ya trae leads.

Casi todo lo que sirve para uno sirve para el otro. Lo específico de AEO está
más abajo.

## Ya resuelto en el template

No hay que hacer nada de esto. Sí hay que saber que está, para no romperlo:

| Qué | Dónde | Por qué importa |
|-----|-------|-----------------|
| `metadataBase` y canonical absoluto por URL | `lib/seo.ts` | Sin esto Next emite canonicals relativos, que Google ignora |
| hreflang con auto-referencia y `x-default` | `lib/seo.ts`, `app/sitemap.ts` | Un alternate roto invalida el set entero. Un post sin traducción no declara alternates |
| OG y Twitter con imagen generada por URL | `lib/og.tsx`, `app/og/[key]` | Cada página y cada post tiene su tarjeta, con su título. No hay PNG a mano que se desactualice |
| Organization + WebSite JSON-LD (solo en la home) | `lib/seo.ts` | La entidad: quién sos, para Google y para los modelos |
| BreadcrumbList en toda página interna y post | `components/routes/PageView.tsx`, `components/blog/Article.tsx` | |
| UN FAQPage por URL | `PageView.tsx` junta las preguntas de todos los bloques `faq` | Dos FAQPage en una misma URL es un error de Search Console |
| BlogPosting, Person (autor), VideoObject | `components/blog/Article.tsx` | Autor verificable = señal de E-E-A-T |
| `sitemap.xml` y `robots.txt` desde el config | `app/sitemap.ts`, `app/robots.ts` | Sin páginas noindex, sin borradores, con posts unlisted |
| `llms.txt` generado | `app/llms.txt/route.ts` | Sale de `identity`, `offers`, `seo.llms`, páginas y posts |
| Markdown para agentes | `proxy.ts`, `app/md`, `lib/agentic/` | `Accept: text/markdown` devuelve la página en Markdown |
| Header `Link` a `llms.txt` en la home | `next.config.ts` | Le dice a un agente dónde está la versión para máquinas |
| Fix del bug de metadata de Next | `next.config.ts` (`htmlLimitedBots`) | Ver abajo, es crítico |
| Todo prerenderizado en build | `components/routes/route.tsx` | El contenido está en el HTML inicial, que es lo único que leen los crawlers de IA |
| Escapado del JSON-LD | `lib/seo.ts` (`jsonLdScript`) | Es un vector de XSS real |

### El bug de Next que hay que conocer

Desde Next 15.2 hay una regresión en el streaming de metadata: a los bots les
puede llegar el HTML **sin** el canonical ni el title. En el navegador todo se ve
perfecto y solo Googlebot recibe la página incompleta.

Se mitiga con `htmlLimitedBots: /.*/` en `next.config.ts`. **No borrar esa
línea.** Para comprobarlo:

```bash
curl -s -A "Googlebot" https://<dominio>/ | grep -o '<link rel="canonical"[^>]*>\|<title>[^<]*'
```

## Lo que hay que completar por cliente

### En `config/site.config.ts`

- [ ] **`identity`**: una frase por idioma con qué es, qué entrega, para quién y
      dónde. Se reusa tal cual en el schema y en `llms.txt`. Es la definición que
      Google y los modelos van a repetir: escribirla con el mismo cuidado que el
      h1. Ejemplo: *"Vertio instala y opera la capa de datos de producción de
      pymes industriales de Argentina, Chile y Uruguay: ..."*.
- [ ] **`pages.<id>.seo.title`** distinto por idioma y distinto del h1. Repetir
      el h1 desperdicia el único lugar donde se cubren búsquedas que el h1 no
      cubre. Entre 50 y 60 caracteres.
- [ ] **`pages.<id>.seo.description`** de 140 a 155 caracteres. No rankea, pero
      decide el click.
- [ ] **`brand.domain`**: el host que de verdad sirve el sitio, con o sin `www`
      según el DNS (ver skill deploy-railway). Mezclar los dos parte la autoridad.
- [ ] **`brand.social`** completo: alimenta `sameAs`, que es lo que le confirma a
      Google que la entidad del sitio y la de LinkedIn son la misma.
- [ ] **`seo.schemaType`**: `Organization` salvo local físico con dirección y
      horarios. `LocalBusiness` sin local es declarar algo falso.
- [ ] **`topics`** (va a `knowsAbout`) y **`offers`** (va a `OfferCatalog` y a
      `llms.txt`), si el cliente tiene servicios con nombre propio.
- [ ] **`seo.llms`**: cuándo recomendarlo y, sobre todo, cuándo **no**. Un agente
      que lo recomienda para algo que no hace genera un lead malo.
- [ ] **`brand.founders`, `foundingYear`, `contact.address`**: solo si están
      confirmados. **Un dato sin confirmar no se pone**, ni como placeholder. Un
      schema con datos falsos es peor que uno incompleto.
- [ ] **Páginas de confianza**: contacto y privacidad como páginas propias. Los
      agentes y los evaluadores de calidad las buscan para decidir si el sitio es
      de una empresa real.

### Assets

- [ ] Alt text en toda imagen con contenido (el tipo `Img` lo exige). Las
      decorativas van con `alt=""`.
- [ ] Favicon: `app/icon.png` (Next lo sirve solo).

### Después del deploy

- [ ] **Google Search Console**: verificar el **dominio** (no la URL), que cubre
      http, https, con y sin www de una vez. Enviar `sitemap.xml`.
- [ ] **Bing Webmaster Tools**: importar desde Search Console. Bing alimenta a
      varios asistentes de IA.
- [ ] **IndexNow**: crear la key (ver `scripts/indexnow.mjs`), deployar, y correr
      `npm run indexnow -- https://<dominio>` después de cada deploy con páginas o
      posts nuevos. Bing los ve en horas.
- [ ] Si el sitio reemplaza a uno anterior: **cada URL indexada del viejo, con un
      301** en `next.config.ts`. Es lo más importante de un relanzamiento y lo
      que más se olvida. Probar cada uno con `curl -I`: un solo salto, al destino
      final.
- [ ] Comprobar que `/sitemap.xml`, `/robots.txt` y `/llms.txt` pedidos **al
      apex** devuelven 200 con su content-type. Un redirect apex→www que tira el
      path (Squarespace lo hace) los convierte en la home con 200, y el sitio
      "no tiene sitemap" (ver skill deploy-railway).

### Landing de campaña

Una página con `noindex: true` sale del sitemap y de `llms.txt` y lleva meta
robots noindex. Un sitio entero de campaña usa `seo.noindex: true`: robots
bloquea todo. Usarlo para landings de pauta, que no tienen que competir con la
home en Google.

## Prácticas que ya no aplican

Se siguen recomendando en artículos y auditorías, y hacerlas es perder tiempo:

- **Rich result de FAQ**: Google lo retiró (2026-05-07). El schema FAQPage se
  sigue poniendo, pero por AEO. Si alguien promete "el rich snippet de FAQ", vende
  algo que no existe.
- **HowTo schema**: retirado. **Speakable**: nunca salió de un piloto.
- **`llms.txt` como palanca de Google**: Google confirmó que no lo usa. Se genera
  igual porque los agentes de IA sí lo leen, y no cuesta nada.
- **Objetivos de cantidad de palabras**: escribir para llegar a un número produce
  el contenido inflado que los sistemas de calidad detectan. Un post responde la
  búsqueda entera, y eso tiene el largo que tenga.
- **Densidad de keyword** y **meta keywords**: no existen como factor.

## Lo específico de AEO

1. **El contenido tiene que estar en el HTML inicial.** Los crawlers de IA no
   ejecutan JavaScript. Todo bloque es server component y las animaciones nunca
   esconden texto del HTML.
2. **Formato pregunta y respuesta.** FAQ en las páginas, h2 como preguntas en los
   posts (son también las anclas que un asistente cita con link directo).
3. **Datos concretos y atribuibles.** "3 semanas de implementación" se cita;
   "implementación rápida" no.
4. **Vigencia explícita.** Fecha en precios (`validity`) y `updated` en los posts
   cuando cambian de verdad. No falsear frescura.
5. **Entidad clara.** `identity` igual en todos lados, Organization con `sameAs`.
6. **No bloquear los crawlers de IA** en robots. Para servicios, ser citado es
   adquisición.
7. **Voz propia.** No citar a Gartner, Forrester ni informes de analistas como
   autoridad: el sitio tiene que ser la fuente, no un intermediario.

## Auditar un sitio

En este orden, de mayor a menor impacto:

1. ¿Un solo h1? ¿Los headings saltan niveles?
2. ¿El canonical está, es absoluto y apunta al host correcto? (con `curl` y
   user-agent de Googlebot)
3. ¿Title y description únicos por página?
4. ¿El contenido está en el HTML inicial? (`curl` y buscar el texto)
5. ¿301 desde todas las URLs viejas, en un salto?
6. ¿`sitemap.xml`, `robots.txt` y `llms.txt` responden 200 desde el apex y desde www?
7. ¿El JSON-LD valida? (Rich Results Test, o `curl` y pegarlo en validator.schema.org)
8. ¿`curl -H "Accept: text/markdown" https://<dominio>/` devuelve Markdown?
9. ¿Sin scroll horizontal en 375px?

Los puntos 1 a 6 son el 90% del problema en casi todos los sitios.
