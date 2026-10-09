import type { StatsBlock } from '@/config/blocks/stats'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'stats',
  name: { es: 'Números', en: 'Stats' },
  when: {
    es: 'Cuando hay números verificables del negocio y los competidores solo tienen adjetivos.',
    en: 'When you have verifiable business numbers and competitors only have adjectives.',
  },
  origin: 'Cliente',
}

export const examples: I18n<StatsBlock[]> = {
  es: [
    {
      type: 'stats',
      id: 'stats-cards',
      eyebrow: 'Resultados',
      heading: { before: 'Lo que cambia en el ', highlight: 'primer trimestre' },
      // Este ejemplo muestra cómo se ve un dato sin confirmar: atenuado y,
      // en desarrollo, con el aviso.
      items: [
        { value: '-18%', label: 'de scrap promedio' },
        { value: '3 semanas', label: 'de la firma a la primera línea midiendo' },
        { value: '+22%', label: 'de OEE en la línea más crítica', placeholder: true },
      ],
      source: 'Promedio de las plantas que cumplieron 90 días con Vertio en 2025.',
    },
    {
      type: 'stats',
      id: 'stats-band',
      variant: 'band',
      items: [
        { value: '+40', label: 'plantas industriales' },
        { value: '1.200', label: 'máquinas conectadas' },
        { value: '3', label: 'países' },
        { value: '18.000', label: 'turnos medidos' },
        { value: '3 semanas', label: 'para estar operativo' },
        { value: '0', label: 'cambios de ERP' },
      ],
    },
  ],
  en: [
    {
      type: 'stats',
      id: 'stats-cards',
      eyebrow: 'Results',
      heading: { before: 'What changes in the ', highlight: 'first quarter' },
      // This example shows what an unconfirmed figure looks like: dimmed and,
      // in development, flagged.
      items: [
        { value: '-18%', label: 'average scrap' },
        { value: '3 weeks', label: 'from signing to the first line measuring' },
        { value: '+22%', label: 'OEE on the most critical line', placeholder: true },
      ],
      source: 'Average across plants that completed 90 days with Vertio in 2025.',
    },
    {
      type: 'stats',
      id: 'stats-band',
      variant: 'band',
      items: [
        { value: '+40', label: 'industrial plants' },
        { value: '1,200', label: 'connected machines' },
        { value: '3', label: 'countries' },
        { value: '18,000', label: 'shifts measured' },
        { value: '3 weeks', label: 'to go live' },
        { value: '0', label: 'ERP replacements' },
      ],
    },
  ],
}
