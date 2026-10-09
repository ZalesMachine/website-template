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
  ],
}
