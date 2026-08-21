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

### 4. Llenar el config

Editar `config/site.config.ts`. Es el único archivo de contenido. Reglas:

- **No dejar contenido de ejemplo.** El ejemplo del template es una empresa
  ficticia; si queda una frase suya en el sitio del cliente, es un papelón.
  Buscar "Vertio" antes de deployar.
- **Sacar de `sections` lo que no tenga contenido real.** Una sección de logos
  con placeholders destruye más credibilidad que la que construye. Es mejor una
  landing de cinco secciones sólidas que una de diez con relleno.
- **Chequear las URLs de los CTA.** Un CTA que apunta a un Calendly que no
  existe es la forma más caras de perder un lead.

### 5. Identidad visual

Editar `config/theme.config.ts` (colores) y `lib/fonts.ts` (tipografías). Los
acentos son roles, no colores: `primary` es la acción, `secondary` el apoyo,
`tertiary` el dato. Mientras se respeten los roles, cambiar la paleta no rompe
nada.

Si el cliente tiene manual de marca, usar sus colores. Si no tiene, elegir
partiendo de su rubro y de lo que hacen sus competidores: parecerse al líder de
la categoría no diferencia.

Ojo con el contraste. Los acentos del template son pastel y funcionan sobre
fondo oscuro; sobre fondo claro son ilegibles y hay que bajarles la luminosidad.

### 6. Assets

- `public/images/logo.svg`: el logo del cliente. SVG si se puede.
- `public/images/logos/`: logos de clientes suyos, en SVG o PNG con fondo
  transparente.
- `public/og/og-image.png`: 1200x630. Es la imagen que se ve al compartir el
  link en WhatsApp, LinkedIn o Slack. Sin esto, el link se comparte como un
  rectángulo vacío, y en canales sociales eso mata el click.

### 7. Verificar antes de deployar

```bash
npm run check          # typecheck + build
npm run start          # y revisar en el navegador
```

Lista de control:

- [ ] Un solo `<h1>` en la página
- [ ] El title es distinto del h1 y distinto entre idiomas
- [ ] Ninguna mención a la empresa de ejemplo
- [ ] Todos los CTA llevan a una URL que existe
- [ ] Se ve bien en 375px de ancho, sin scroll horizontal
- [ ] Los precios tienen nota de vigencia
- [ ] La imagen de OG existe y pesa menos de 1 MB
- [ ] El sitio se entiende con las imágenes bloqueadas

### 8. Deploy

Cargar `deploy-railway`.

## Lo que este template deliberadamente no trae

- **Blog**: se decidió dejarlo afuera para que el template sea una landing de
  conversión y nada más. Si un cliente lo necesita, es una fase aparte.
- **Newsletter**: idem.
- **CMS**: el contenido vive en un archivo de TypeScript. Para una landing que
  cambia cada varios meses, un CMS es infraestructura que no se paga sola. Si el
  cliente va a editar textos solo, eso es otro proyecto.
