import type { MediaBlock } from '@/config/blocks/media'
import type { I18n } from '@/config/types'

// Solo imágenes locales: el template no trae un video de muestra. Para la
// variante con video, cargar `video: { src: '/videos/x.mp4', poster: {...} }`
// con un archivo en /public; con video, `images` se ignora.

export const meta = {
  type: 'media',
  name: { es: 'Vitrina', en: 'Showcase' },
  when: {
    es: 'Cuando lo que se vende se puede mostrar funcionando (la herramienta en pantalla, piezas reales) y mostrarlo dice más que describirlo.',
    en: 'When what you sell can be shown working (the tool on screen, real outputs) and showing it says more than describing it.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<MediaBlock[]> = {
  es: [
    {
      type: 'media',
      id: 'vitrina-reporte',
      eyebrow: 'El reporte',
      heading: { before: 'Llega al final de cada turno, ', highlight: 'sin que nadie lo arme' },
      text: 'Producción, scrap y paradas por máquina y por operario, en el celular del jefe de planta antes de que empiece el turno siguiente.',
      cta: { label: 'Pedir un reporte de muestra', href: 'https://calendly.com/vertio/diagnostico', external: true },
      images: [
        { src: '/images/logo.svg', alt: 'Reporte del turno noche, línea 2' },
        { src: '/images/logos/cliente-1.svg', alt: 'Paradas de la semana por causa' },
        { src: '/images/logos/cliente-2.svg', alt: 'Scrap por operario' },
      ],
      caption: 'Reportes reales con los nombres tapados',
      layout: 'right',
    },
    {
      type: 'media',
      id: 'vitrina-terminal',
      heading: { before: 'La causa de cada parada, ', highlight: 'en dos toques' },
      text: 'El operario la marca en la terminal de piso en el momento. Sin papel y sin cargar nada al final del turno.',
      images: [{ src: '/images/logos/cliente-3.svg', alt: 'Terminal de piso con las causas de parada' }],
      layout: 'left',
    },
  ],
  en: [
    {
      type: 'media',
      id: 'showcase-report',
      eyebrow: 'The report',
      heading: { before: 'It arrives at the end of every shift, ', highlight: 'with nobody building it' },
      text: 'Output, scrap and stops per machine and per operator, on the plant manager phone before the next shift starts.',
      cta: { label: 'Request a sample report', href: 'https://calendly.com/vertio/diagnostico', external: true },
      images: [
        { src: '/images/logo.svg', alt: 'Night shift report, line 2' },
        { src: '/images/logos/cliente-1.svg', alt: 'Weekly stops by cause' },
        { src: '/images/logos/cliente-2.svg', alt: 'Scrap per operator' },
      ],
      caption: 'Real reports with names hidden',
      layout: 'right',
    },
    {
      type: 'media',
      id: 'showcase-terminal',
      heading: { before: 'The cause of every stop, ', highlight: 'in two taps' },
      text: 'The operator logs it on the floor terminal on the spot. No paper, and nothing to enter at the end of the shift.',
      images: [{ src: '/images/logos/cliente-3.svg', alt: 'Floor terminal with stop causes' }],
      layout: 'left',
    },
  ],
}
