import type { NextConfig } from 'next'

const config: NextConfig = {
  // Necesario para el Dockerfile: empaqueta solo lo que el server usa.
  output: 'standalone',

  // Desde Next 15.2 hay una regresión en el streaming de metadata que le saca
  // el canonical y el title a Googlebot. Esto la desactiva para todos los bots.
  // No es opcional: un canonical ausente hace que Google elija él cuál es la
  // URL principal, y suele elegir mal.
  htmlLimitedBots: /.*/,

  // Todo se genera en build, pero si algún día una ruta lee el blog en
  // runtime, content/ tiene que viajar en la imagen standalone.
  outputFileTracingIncludes: {
    '/*': ['./content/**/*'],
  },

  async headers() {
    return [
      {
        // Le avisa a un agente que llega a la home dónde está la versión para
        // máquinas, sin que tenga que adivinar la convención.
        source: '/',
        headers: [{ key: 'Link', value: '</llms.txt>; rel="describedby"; type="text/plain"' }],
      },
    ]
  },

  async redirects() {
    return [
      // Cuando el sitio reemplaza a uno anterior, cada URL vieja que Google
      // tenga indexada va acá con un 301. Sin esto se pierde la autoridad
      // acumulada y el sitio arranca de cero en el ranking.
      // { source: '/vieja-url', destination: '/', permanent: true },
    ]
  },
}

export default config
