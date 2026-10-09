import type { Office, OfficesBlock } from '@/config/blocks/offices'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'offices',
  name: { es: 'Oficinas', en: 'Offices' },
  when: {
    es: 'Cuando la cercanía es parte de lo que se compra: saber que hay alguien a treinta cuadras decide.',
    en: 'When proximity is part of what is bought: knowing someone is thirty blocks away decides it.',
  },
  origin: 'Cliente',
}

const items: Office[] = [
  { city: 'Rosario', address: 'Av. Pellegrini 1450, piso 3' },
  { city: 'Buenos Aires', address: 'Av. Córdoba 1240, piso 6', main: true, href: 'https://maps.google.com/?q=Av.+Córdoba+1240+Buenos+Aires' },
  { city: 'Córdoba', address: 'Bv. San Juan 320' },
  { city: 'Mendoza', address: 'Av. San Martín 1020' },
  { city: 'Santiago de Chile', address: 'Av. Providencia 1760' },
  { city: 'Montevideo', address: 'Av. 18 de Julio 1180' },
]

export const examples: I18n<OfficesBlock[]> = {
  es: [
    {
      type: 'offices',
      id: 'offices',
      eyebrow: 'Dónde estamos',
      heading: { before: 'Un técnico a ', highlight: 'menos de un día', after: ' de tu planta' },
      lede: 'Seis oficinas en tres países. La instalación y el soporte presencial salen de la más cercana.',
      items,
      mainLabel: 'Casa central',
      note: 'Atención presencial con turno previo',
    },
  ],
  en: [
    {
      type: 'offices',
      id: 'offices',
      eyebrow: 'Where we are',
      heading: { before: 'A technician ', highlight: 'less than a day', after: ' from your plant' },
      lede: 'Six offices in three countries. Installation and on-site support come from the closest one.',
      items,
      mainLabel: 'Head office',
      note: 'On-site visits by appointment',
    },
  ],
}
