---
name: nuevo-cliente
description: Flujo completo para armar el sitio de un cliente nuevo a partir del template, desde la primera llamada hasta el deploy. Usar cuando se arranca un sitio nuevo o cuando hay que decidir qué información pedirle al cliente antes de escribir una sola línea.
---

# Armar el sitio de un cliente nuevo

El template resuelve el código. Lo que hace bueno o malo al sitio es la
información que entra, y esa información hay que ir a buscarla. Un sitio armado
con lo que el cliente dice de sí mismo en la primera llamada sale genérico
siempre.

## Orden de trabajo

El error más común es empezar por el diseño. El orden que funciona es:
información, después mensaje, después estructura, después visual.

### 1. Conseguir la materia prima (antes de escribir nada)

Pedile al cliente, en este orden de prioridad:

1. **Grabaciones o notas de llamadas de venta.** Es la fuente más valiosa y
   casi nadie la ofrece: hay que pedirla explícitamente. De ahí salen los
   dolores en las palabras del cliente final, las objeciones reales y las
   preguntas que se repiten.
2. **Números concretos.** Cantidad de clientes, resultado promedio, tiempo de
   implementación, algún antes y después. Sin números, el sitio queda lleno de
   adjetivos y todos los competidores dicen los mismos adjetivos.
3. **Los mails que responde una y otra vez.** Ahí están las FAQ, ya escritas.
4. **Tres clientes a los que se les pueda pedir un testimonio con nombre.**
5. **Qué le preguntan cuando están por decir no.** Esas son las objeciones que
   la landing tiene que responder, y son las que el cliente no ofrece solo.

Si el cliente no tiene números, no inventes: conseguilos. Contar clientes y
mirar el resultado de los últimos tres proyectos es media hora de trabajo y
cambia el sitio entero.

### 2. Definir el mensaje

Con el material a la vista, cargar `landing-copy` y escribir el mensaje
principal antes de tocar el config. Si no se puede completar la frase "ayudamos
a [quién específico] a [resultado medible] mediante [método]", todavía no
alcanza para escribir la home.

### 3. Elegir la estructura

Cargar `landing-arquitectura`. El orden por defecto sirve para la mayoría de los
negocios de servicios, pero hay casos donde conviene cambiarlo, y ahí está
explicado cuáles.

### 4. Arrancar el repo del cliente

```bash
gh repo create nfrancese-zalesmachine/<cliente>-website --private \
  --template nfrancese-zalesmachine/website-template --clone
cd <cliente>-website && npm install
```

Si el repo template no está marcado como template en GitHub, clonar y cambiar el
remote. Nunca trabajar un cliente adentro del repo `website-template`: las
mejoras genéricas se traen de vuelta a mano (ver "Devolver lo aprendido").

### 5. Decidir la forma del sitio

Tres preguntas, en `config/site.config.ts`:

1. **¿Uno o dos idiomas?** `locales: ['es']`, `['es', 'en']` o `['en', 'es']`. El
   primero se sirve en la raíz. No hay que mover carpetas: el resto lo resuelve
   el template.
2. **¿Sitio o landing de campaña?**
   - Sitio: `pages` con `home` y las páginas que hagan falta (cada página es una
     entrada, sin crear archivos). Nav y pie completos.
   - Campaña: una página con `header: { nav: false }`, `noindex: true`, `utm` y
     sus CTA con `track: true`. Si el sitio entero es de campaña,
     `seo.noindex: true`.
3. **¿Blog?** Si sí, completar `blog` (path, autores con LinkedIn real, clusters)
   y cargar la skill `blog-post`. Si no, borrar el bloque `blog` entero: se
   apagan las rutas, el link y el sitemap.

### 6. Llenar el config

Es el único archivo de contenido. Reglas:

- **Elegir bloques mirando `/catalogo`** (`npm run dev`). Están todos, con todas
  sus variantes y cuándo usar cada uno. Los tipos con sus campos están en
  `config/blocks/` y la guía en la skill `bloques`.
- **`identity`**: la frase de qué es, qué entrega, para quién y dónde. Se reusa
  en schema y `llms.txt`. Ver skill `seo-aeo`.
- **No dejar contenido de ejemplo.** `npm run check` falla si queda "Vertio" en
  el config o en `content/` cuando la marca es otra. Borrar los posts de ejemplo
  de `content/blog/`.
- **Números sin confirmar van con `placeholder: true`.** Se ven con un aviso en
  desarrollo y `npm run check` no deja deployar mientras quede alguno. Es la
  forma de armar el sitio antes de tener todos los datos sin que se escape uno
  inventado.
- **No rellenar.** Un bloque sin contenido real no se pone. Una landing de cinco
  bloques sólidos le gana a una de diez con relleno.
- **Chequear las URLs de los CTA.** Un CTA a un Calendly que no existe es la
  forma más cara de perder un lead.
- **Textos de interfaz** ("Ver más", "Idioma", el aviso de 404): ya vienen en
  `config/ui.config.ts`. Si el cliente quiere otros, se pisan en `site.ui`.

### 7. Identidad visual

- **Colores**: `config/theme.config.ts`. Los acentos son roles (`primary` es la
  acción, `secondary` el apoyo, `tertiary` el dato) y el texto también
  (`heading`, `text`, `muted`, `faint`). Mientras se respeten los roles, cambiar
  la paleta no rompe nada.
- **Claro u oscuro**: `mode`. Varios sitios de clientes son claros; ZalesMachine
  es oscuro. En claro, si el `primary` de la marca es claro (lima, amarillo),
  definir `primaryStrong` con una versión oscura para botones y texto chico, y
  chequear 4,5:1 contra `onPrimary`. El comentario de `theme.config.ts` tiene los
  pasos.
- **Tipografías**: `lib/fonts.ts`. Google Fonts o un archivo propio con
  `next/font/local` (ejemplo de un cliente en el comentario). Roles: `display`
  (títulos), `body` (párrafos), `mono` (etiquetas y números).
- **Íconos**: los de lucide alcanzan para empezar. Si la grilla de servicios se
  ve "de plantilla", dibujar los propios con la skill `iconos`.
- Si el cliente tiene manual de marca, usar sus colores. Si no, partir del rubro
  y de lo que hacen sus competidores: parecerse al líder no diferencia.
- **Después de tocar el tema, recorrer `/catalogo` entero** en mobile y desktop.
  Es la forma rápida de ver que ningún bloque quedó con poco contraste.

### 8. Assets

- `public/images/logo.svg` (y `logoInverse` si el header o algún bloque va sobre
  el color opuesto).
- `public/images/logos/`: logos de clientes, SVG o PNG con fondo transparente.
  Sin logo, el bloque muestra el nombre en texto: mejor eso que un logo pixelado.
- `app/icon.png`: el favicon.
- La imagen de OG **no** se hace a mano: se genera por página desde el config.

### 9. Verificar antes de deployar

```bash
npm run check     # typecheck + reglas del template + build
npm test          # negociación de Markdown y UTM
npm run start
```

Lista de control:

- [ ] Un solo `<h1>` por página
- [ ] Title distinto del h1 y distinto entre idiomas
- [ ] Todos los CTA llevan a una URL que existe (los de campaña, con UTM)
- [ ] 375px de ancho sin scroll horizontal
- [ ] Precios con nota de vigencia
- [ ] `/og/<idioma>--home.png` se ve bien (titular corto, sin cortes)
- [ ] El sitio se entiende con las imágenes bloqueadas
- [ ] Con "reducir movimiento" activado en el sistema, nada queda escondido

### 10. Deploy

Cargar `deploy-railway`.

## Devolver lo aprendido al template

Si en un cliente se arregla un bug del template o se arma un bloque que le
sirve a otro, se lleva a `website-template` en un PR aparte, generalizado (sin
texto ni colores del cliente) y con su ejemplo en `examples/blocks/`. Es lo que
no pasó con tres sitios de clientes: los tres arreglaron lo mismo por separado y el
template se quedó atrás. El master template existe para que eso no se repita.

## Lo que este template deliberadamente no trae

- **Newsletter**: vive en otro repo. El blog no tiene formulario de suscripción.
- **CMS**: el contenido vive en TypeScript y Markdown dentro del repo. El equipo
  edita con Claude Code y el historial de git es el de cada texto. Si el cliente
  va a editar solo, eso es otro proyecto.
- **Formularios propios**: los CTA van a un agendador, un mail o el formulario
  del CRM del cliente. Un formulario propio necesita backend, anti-spam y
  alguien que mire la base.
