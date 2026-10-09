import type { CriteriaBlock } from '@/config/blocks/criteria'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'criteria',
  name: { es: 'Criterios en racimo', en: 'Criteria cluster' },
  when: {
    es: 'Para mostrar lo que el producto mide, evalúa o conecta, convergiendo en tu marca.',
    en: 'To show what the product measures, scores or connects, converging on your brand.',
  },
  origin: 'Cliente',
}

export const examples: I18n<CriteriaBlock[]> = {
  es: [
    {
      type: 'criteria',
      id: 'criteria-cluster',
      eyebrow: 'Qué medimos',
      heading: { before: 'Siete cosas que tu planta ', highlight: 'hoy no está viendo' },
      lede: 'Cada una sale de un sensor o de una terminal, no de una planilla. Todas llegan al mismo tablero.',
      items: [
        { label: 'Ciclo por pieza', icon: 'timer' },
        { label: 'Paradas', icon: 'alarm' },
        { label: 'Scrap', icon: 'trending-down' },
        { label: 'Consumo', icon: 'zap' },
        { label: 'Operario', icon: 'user-check' },
        { label: 'Cambio de matriz', icon: 'repeat' },
        { label: 'Calidad', icon: 'badge-check' },
      ],
      cta: { label: 'Ver qué se puede medir en tu planta', href: '#contacto' },
      note: 'En el relevamiento te decimos qué se puede medir y qué no, antes de que firmes.',
    },
  ],
  en: [
    {
      type: 'criteria',
      id: 'criteria-cluster',
      eyebrow: 'What we measure',
      heading: { before: 'Seven things your plant ', highlight: 'is not seeing today' },
      lede: 'Each one comes from a sensor or a terminal, not from a spreadsheet. All of them land on the same dashboard.',
      items: [
        { label: 'Cycle time', icon: 'timer' },
        { label: 'Stops', icon: 'alarm' },
        { label: 'Scrap', icon: 'trending-down' },
        { label: 'Energy use', icon: 'zap' },
        { label: 'Operator', icon: 'user-check' },
        { label: 'Die change', icon: 'repeat' },
        { label: 'Quality', icon: 'badge-check' },
      ],
      cta: { label: 'See what we can measure in your plant', href: '#contacto' },
      note: 'In the site survey we tell you what can and cannot be measured, before you sign.',
    },
  ],
}
