import type { FinalCtaBlock } from '@/config/blocks/final-cta'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'finalCta',
  name: { es: 'Cierre', en: 'Final CTA' },
  when: {
    es: 'Siempre, al final de la página: quien llegó hasta acá leyó todo y está decidiendo.',
    en: 'Always, at the end of the page: whoever got here read everything and is deciding.',
  },
  origin: 'Template',
}

export const examples: I18n<FinalCtaBlock[]> = {
  es: [
    {
      type: 'finalCta',
      id: 'final-cta',
      heading: { before: 'En 30 minutos sabés ', highlight: 'qué datos ya tenés', after: '.' },
      sub: 'Un diagnóstico sin costo: revisamos tu ERP, tus planillas y tus máquinas, y te decimos qué se puede medir mañana.',
      cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
      note: 'Sin compromiso. Si no aplica, te lo decimos en la llamada.',
    },
    {
      type: 'finalCta',
      id: 'final-cta-orbit',
      heading: { before: 'Empezá por ', highlight: 'el módulo que más te duele', after: '.' },
      sub: 'En el diagnóstico vemos cuál conviene primero. Los otros se suman después, sobre el mismo dato.',
      cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
      note: 'Sin compromiso.',
      orbit: [
        { label: 'Captura de datos', href: '#solution' },
        { label: 'Tablero por turno' },
        { label: 'Costo por unidad' },
        { label: 'Mantenimiento' },
      ],
    },
  ],
  en: [
    {
      type: 'finalCta',
      id: 'final-cta',
      heading: { before: 'In 30 minutes you know ', highlight: 'which data you already have', after: '.' },
      sub: 'A free diagnosis: we review your ERP, your spreadsheets and your machines, and tell you what can be measured tomorrow.',
      cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
      note: 'No commitment. If it does not apply, we tell you on the call.',
    },
    {
      type: 'finalCta',
      id: 'final-cta-orbit',
      heading: { before: 'Start with ', highlight: 'the module that hurts most', after: '.' },
      sub: 'In the diagnosis we see which one goes first. The others join later, on the same data.',
      cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
      note: 'No commitment.',
      orbit: [
        { label: 'Data capture', href: '#solution' },
        { label: 'Per-shift dashboard' },
        { label: 'Unit cost' },
        { label: 'Maintenance' },
      ],
    },
  ],
}
