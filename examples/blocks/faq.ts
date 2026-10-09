import type { FaqBlock } from '@/config/blocks/faq'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'faq',
  name: { es: 'Preguntas frecuentes', en: 'FAQ' },
  when: {
    es: 'Antes del cierre, con las objeciones reales; sumá tabla o link cuando una respuesta tiene números o un artículo que la desarrolla.',
    en: 'Before the closing block, with the real objections; add a table or a link when an answer has numbers or an article that expands it.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<FaqBlock[]> = {
  es: [
    {
      type: 'faq',
      id: 'faq',
      eyebrow: 'Preguntas frecuentes',
      heading: { before: 'Lo que nos preguntan ', highlight: 'antes de arrancar' },
      items: [
        {
          q: '¿Tengo que cambiar mi ERP?',
          a: 'No. Vertio se conecta al ERP que ya usás y lee de ahí lo que necesita. Nadie cambia de sistema ni aprende uno nuevo.',
        },
        {
          q: '¿Cuánto cuesta?',
          a: 'Depende de cuántas líneas de producción conectes. Una línea cuesta USD 600 por mes, de dos a cinco líneas USD 1.400, y de seis a doce USD 2.600. Los sensores y las terminales van incluidos en el abono, sin inversión inicial.',
          table: {
            head: ['Plan', 'Líneas', 'Por mes', 'Hardware'],
            rows: [
              ['Una línea', '1', 'USD 600', 'Incluido'],
              ['Planta chica', '2 a 5', 'USD 1.400', 'Incluido'],
              ['Planta mediana', '6 a 12', 'USD 2.600', 'Incluido'],
            ],
            note: 'Precios vigentes a octubre de 2026, sin impuestos.',
          },
        },
        {
          q: '¿Cuánto tarda en estar funcionando?',
          a: 'Tres semanas desde la firma. La primera semana instalamos sensores, la segunda conectamos el ERP y la tercera tu equipo ya lee el reporte por turno.',
          link: { label: 'Leer cómo es la instalación, día por día', href: '/blog/instalacion-vertio' },
        },
      ],
    },
  ],
  en: [
    {
      type: 'faq',
      id: 'faq',
      eyebrow: 'FAQ',
      heading: { before: 'What people ask us ', highlight: 'before starting' },
      items: [
        {
          q: 'Do I have to change my ERP?',
          a: 'No. Vertio connects to the ERP you already use and reads what it needs from there. Nobody switches systems or learns a new one.',
        },
        {
          q: 'How much does it cost?',
          a: 'It depends on how many production lines you connect. One line costs USD 600 per month, two to five lines USD 1,400, and six to twelve USD 2,600. Sensors and floor terminals are included in the fee, with no upfront investment.',
          table: {
            head: ['Plan', 'Lines', 'Per month', 'Hardware'],
            rows: [
              ['Single line', '1', 'USD 600', 'Included'],
              ['Small plant', '2 to 5', 'USD 1,400', 'Included'],
              ['Mid-size plant', '6 to 12', 'USD 2,600', 'Included'],
            ],
            note: 'Prices as of October 2026, before taxes.',
          },
        },
        {
          q: 'How long until it is running?',
          a: 'Three weeks from signing. In week one we install sensors, in week two we connect the ERP, and in week three your team is already reading the per-shift report.',
          link: { label: 'Read how the installation goes, day by day', href: '/blog/vertio-installation' },
        },
      ],
    },
  ],
}
