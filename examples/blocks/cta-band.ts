import type { CtaBandBlock } from '@/config/blocks/cta-band'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'ctaBand',
  name: { es: 'Franja de CTA', en: 'CTA band' },
  when: {
    es: 'Entre dos secciones largas, con una frase que retoma lo que se acaba de leer; nunca el mismo texto que otro CTA de la página.',
    en: 'Between two long sections, with a line that picks up what was just read; never the same copy as another CTA on the page.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<CtaBandBlock[]> = {
  es: [
    {
      type: 'ctaBand',
      id: 'cta-diferenciales',
      text: 'Por estos motivos trabajamos con plantas de 30 a 300 personas en tres países.',
      cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
      logos: [
        { src: '/images/logos/cliente-1.svg', name: 'Metalúrgica Sur' },
        { src: '/images/logos/cliente-2.svg', name: 'Plásticos Delta' },
        { src: '/images/logos/cliente-4.svg', name: 'Textil Andina' },
        { name: 'Envases del Litoral' },
      ],
    },
    {
      type: 'ctaBand',
      id: 'cta-servicios',
      text: '¿Querés ver el reporte por turno con los datos de tu planta?',
      cta: { label: 'Agendá 30 minutos', href: 'https://calendly.com/vertio/diagnostico', external: true },
    },
    {
      type: 'ctaBand',
      id: 'cta-glow',
      glow: true,
      text: 'El relevamiento no tiene costo y en una semana tenés el primer reporte.',
      cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
    },
  ],
  en: [
    {
      type: 'ctaBand',
      id: 'cta-differentials',
      text: 'This is why we work with plants of 30 to 300 people in three countries.',
      cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
      logos: [
        { src: '/images/logos/cliente-1.svg', name: 'Metalúrgica Sur' },
        { src: '/images/logos/cliente-2.svg', name: 'Plásticos Delta' },
        { src: '/images/logos/cliente-4.svg', name: 'Textil Andina' },
        { name: 'Envases del Litoral' },
      ],
    },
    {
      type: 'ctaBand',
      id: 'cta-services',
      text: 'Want to see the per-shift report with your own plant data?',
      cta: { label: 'Book 30 minutes', href: 'https://calendly.com/vertio/diagnostico', external: true },
    },
    {
      type: 'ctaBand',
      id: 'cta-glow',
      glow: true,
      text: 'The survey is free and you get the first report within a week.',
      cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
    },
  ],
}
