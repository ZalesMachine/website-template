import type { VideosBlock } from '@/config/blocks/videos'
import type { I18n } from '@/config/types'

// Los ids son placeholders a propósito (VIDEO_ID_01...): reemplazarlos por URLs
// reales del canal antes de publicar. Tienen el largo de un id de YouTube para
// que el bloque los acepte y se vea la grilla.

export const meta = {
  type: 'videos',
  name: { es: 'Videos', en: 'Videos' },
  when: {
    es: 'Cuando hay videos que muestran el trabajo de verdad (recorridos, casos, la herramienta en pantalla).',
    en: 'When there are videos that show the real work (walkthroughs, cases, the tool on screen).',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<VideosBlock[]> = {
  es: [
    {
      type: 'videos',
      id: 'videos',
      eyebrow: 'YouTube',
      heading: { before: 'Mirá cómo lo ', highlight: 'hacemos de verdad' },
      lede: 'Recorridos por plantas reales y por el reporte, grabados en nuestra pantalla.',
      items: [
        {
          url: 'https://www.youtube.com/watch?v=VIDEO_ID_01',
          thumbnail: '/images/examples/video-1.svg',
          title: 'Instalación de sensores sin parar la línea',
          description: 'Recorrido por una metalúrgica de 80 personas · 6 min',
        },
        {
          url: 'https://youtu.be/VIDEO_ID_02',
          thumbnail: '/images/examples/video-2.svg',
          title: 'Cómo leer el reporte por turno',
          description: 'Qué mirar primero y qué decisión sale de cada número · 9 min',
        },
        {
          url: 'https://www.youtube.com/watch?v=VIDEO_ID_03',
          thumbnail: '/images/examples/video-3.svg',
          title: 'De estimar el scrap a medirlo',
          description: 'Caso de una planta de plásticos · 12 min',
        },
      ],
      cta: { label: 'Ver el canal', href: 'https://www.youtube.com/@vertio', external: true },
      secondaryCta: { label: 'Ver todos los recursos', href: '/recursos' },
    },
  ],
  en: [
    {
      type: 'videos',
      id: 'videos',
      eyebrow: 'YouTube',
      heading: { before: 'Watch how we ', highlight: 'actually do it' },
      lede: 'Walkthroughs of real plants and of the report, recorded on our own screen. In Spanish.',
      items: [
        {
          url: 'https://www.youtube.com/watch?v=VIDEO_ID_01',
          thumbnail: '/images/examples/video-1.svg',
          title: 'Installing sensors without stopping the line',
          description: 'Walkthrough of an 80-person metalworks plant · 6 min',
        },
        {
          url: 'https://youtu.be/VIDEO_ID_02',
          thumbnail: '/images/examples/video-2.svg',
          title: 'How to read the per-shift report',
          description: 'What to look at first and which decision comes from each number · 9 min',
        },
        {
          url: 'https://www.youtube.com/watch?v=VIDEO_ID_03',
          thumbnail: '/images/examples/video-3.svg',
          title: 'From estimating scrap to measuring it',
          description: 'A plastics plant case · 12 min',
        },
      ],
      cta: { label: 'See the channel', href: 'https://www.youtube.com/@vertio', external: true },
      secondaryCta: { label: 'See all resources', href: '/resources' },
    },
  ],
}
