---
name: deploy-railway
description: Deploy a Railway y configuración de DNS y dominio, incluidas las trampas que solo aparecen en producción. Usar al publicar un sitio nuevo, al conectar un dominio, o cuando el certificado SSL no se emite.
---

# Deploy a Railway y DNS

Todo lo de acá está probado en producción. Las secciones de trampas existen
porque cada una costó tiempo real de debug.

## Deploy

1. Repo en GitHub.
2. En Railway: **New Project → Deploy from GitHub repo**.
3. Railway detecta el `Dockerfile` y lo usa. **No dejarlo adivinar con
   Nixpacks**: la imagen pasa de ~100 MB a ~1 GB y los builds se vuelven lentos.
4. Verificar que la primera build termine y que el dominio `*.up.railway.app`
   sirva el sitio antes de tocar el dominio propio. Debuggear DNS y build al
   mismo tiempo es innecesariamente difícil.

### Antes de pushear

`npm run check` tiene que pasar: typecheck, las reglas del template
(`scripts/lint-template.mjs`) y el build. Railway corre el mismo build, así que
lo que falla acá falla allá, pero allá tarda diez minutos en avisar.

### Variables de entorno

Este template no necesita ninguna. Si se agregan:

**Toda variable `NEXT_PUBLIC_*` tiene que estar como Build Variable, no solo como
variable de runtime.** Se hornea en el bundle del browser durante `next build`;
si solo existe en runtime, en el cliente llega `undefined`. El build no falla, y
el error aparece en producción. El `Dockerfile` tiene el patrón comentado de cómo
declararlas.

## Dominio

### La trampa del apex

Railway pide un **CNAME**, y el estándar de DNS no permite CNAME en el apex (el
dominio pelado, sin `www`). Muchos proveedores ofrecen "CNAME flattening" o
"ALIAS" que lo resuelven; Cloudflare y Route53 sí, Squarespace y varios
registradores no.

Si el proveedor no lo soporta, el plan que funciona:

1. **`www` es el dominio canónico**: ahí va el CNAME a Railway.
2. **El apex redirige a `www`** con el forwarding del registrador (301).
3. En `site.config.ts`, `brand.domain` va con `www`. Todo el SEO tiene que
   apuntar al canónico, o la autoridad se parte en dos.

No es una solución de segunda: `www` como canónico es perfectamente normal.

**Cuidado con el forwarding que tira el path.** Squarespace (y otros) redirigen
el apex a `https://www.dominio.com` **sin conservar la ruta**: `dominio.com/sitemap.xml`
termina en la home con un 200. Para Google y para cualquier agente el sitio "no
tiene sitemap, ni robots, ni llms.txt", y las URLs que no existen devuelven 200
en vez de 404. Se comprueba así:

```bash
curl -sIL https://dominio.com/sitemap.xml | grep -iE "^(HTTP|location|content-type)"
```

Si la última línea no es `content-type: application/xml`, el redirect está mal.
El arreglo que funciona es mover el DNS a Cloudflare (ver abajo).

### Mover el DNS a Cloudflare (cuando el registrador no alcanza)

Cloudflare permite CNAME en el apex (flattening) y redirects que conservan el
path. El esquema que funciona, probado en zalesmachine.com:

- `www`: CNAME a Railway, **DNS only** (gris). Railway emite su certificado.
- Apex: `CNAME @ → <target>.up.railway.app` **proxeado** (naranja), más una
  Redirect Rule:

  ```
  Request URL    https://dominio.com/*
  Target URL     https://www.dominio.com/${1}
  Status         301
  Query string   preserve
  ```

- **No agregar el apex como custom domain en Railway**: nunca lo va a verificar
  (el flattening hace invisible el CNAME desde afuera) y queda para siempre en
  "Waiting for DNS update".
- **No poner una regla apex→www en el código**: el redirect en el borde lo
  resuelve sin que la request llegue al origen.

Trampas que costaron tiempo:

- **La importación automática de Cloudflare se come registros.** Después de
  importar, barrer con `dig` contra el NS autoritativo cada subdominio que se
  usa (`dig +short CNAME sub.dominio.com @<ns>.ns.cloudflare.com`). Lo que no
  está, se agrega a mano antes de cambiar los nameservers.
- **El template de regla que parece el correcto es el inverso.** "Redirect from
  WWW to root" manda el sitio al apex; el bueno es "Redirect from root to WWW".
- **`timeout` no existe en macOS**: un `timeout 5 openssl s_client ...` aborta
  sin decir nada y da falsos negativos al chequear certificados.
- Si el registrador bloquea su propio DNS al pasar a nameservers externos
  (Squarespace lo hace), su forwarding viejo queda inofensivo: el tráfico ya no
  le llega.

### Configurar el dominio

En Railway: **Settings → Networking → Custom Domain**. Devuelve dos registros:

| Type | Name | Valor |
|------|------|-------|
| CNAME | `www` | `xxxxxxx.up.railway.app` |
| TXT | `_railway-verify.www` | `railway-verify=...` |

**Los dos son obligatorios.** El TXT de verificación es fácil de pasar por alto y
sin él el certificado nunca se emite.

## Si el certificado SSL no se emite

Chequear en este orden:

1. **`railway domain status <dominio>`** y mirar `Target port`. Si dice `-`, el
   certificado **no se va a emitir nunca**: Railway no arranca la emisión sin un
   puerto al que rutear. Se arregla con
   `railway domain update <dominio> --port 8080`. Esto pasa cuando el dominio se
   agrega por CLI sin `--port`.
2. **`Verified: yes`?** Si no, falta el TXT o todavía no propagó.
3. **El CNAME resuelve al target correcto?** `dig +short CNAME www.dominio.com`.
   Si el dominio se borró y volvió a crear en Railway, **el target cambia** y hay
   que actualizar el DNS.
4. **Hay un registro CAA restrictivo?** `dig +short CAA dominio.com`. Un CAA que
   no incluya al emisor bloquea la emisión.
5. **El aviso "Cloudflare proxy detected"** puede ser un falso positivo si el
   dominio estuvo antes detrás de Cloudflare. Verificar a mano a dónde resuelve:
   `dig +short A www.dominio.com` y después `whois` de esa IP. Si es de Railway,
   el aviso es residual.

Si con todo eso en verde el estado sigue en `VALIDATING_OWNERSHIP` más de una
hora, el problema es interno de Railway y corresponde abrir ticket. Recrear el
dominio a veces destraba el ciclo, pero **cambia el CNAME** y hay que editar el
DNS de nuevo.

## Reemplazar un sitio existente

Esto decide si el relanzamiento conserva o pierde el posicionamiento.

### Antes de la cutover

1. **Inventariar cada URL indexada** del sitio viejo. En Search Console, o
   `site:dominio.com` en Google.
2. **Mapear cada una a un 301** en `next.config.ts`. Las que no tienen
   equivalente van a la home, pero es mejor mandarlas a la sección más parecida:
   un 301 a la home se lee como "esto ya no existe".
3. **Bajar el TTL del DNS** a 300 segundos un día antes. Así, si algo sale mal,
   el rollback tarda cinco minutos y no dos horas.
4. Verificar el sitio nuevo en el dominio de Railway.

### La cutover

1. Cambiar el DNS.
2. Verificar con varios resolvers, no solo el propio:
   ```bash
   for R in 8.8.8.8 1.1.1.1 9.9.9.9; do dig +short CNAME www.dominio.com @$R; done
   ```
3. Esperar el certificado.
4. Probar **cada** redirect con `curl -I` y confirmar que da 301 al destino
   correcto en un solo salto.

### Después

1. Search Console: verificar la propiedad del dominio nuevo y enviar el sitemap.
   Bing Webmaster Tools: importar desde Search Console. Correr
   `npm run indexnow -- https://<dominio>`.
2. Revisar el informe de cobertura a los pocos días para cazar 404 que se
   escaparon del mapeo.

## Correo en el mismo dominio

Si el dominio también sirve casillas, hay dos reglas que no se pueden romper:

1. **Un solo registro SPF por host.** Dos SPF se invalidan mutuamente y los mails
   empiezan a caer en spam. Al sumar un proveedor de envío, se fusionan los
   `include:` en un único registro.
2. **La clave DKIM no se puede reconstruir.** Copiarla completa antes de tocar
   nada y verificar después de pegarla que no se truncó: una clave RSA termina en
   `IDAQAB`.

Al mover una zona de DNS de un proveedor a otro: cargar todos los registros
primero, cambiar los nameservers al final. En ese orden el correo no se corta ni
un minuto.
