import type { LogosBlock } from '@/config/blocks/logos'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'logos',
  name: { es: 'Logos', en: 'Logos' },
  when: {
    es: 'Debajo del hero, cuando hay logos reconocibles que se pueden mostrar: responde "¿esto es serio?" en medio segundo.',
    en: 'Right below the hero, when there are recognizable logos you are allowed to show: it answers "is this serious?" in half a second.',
  },
  origin: 'Cliente',
}

const plants = [
  { src: '/images/logos/cliente-1.svg', name: 'Metalúrgica Sur' },
  { src: '/images/logos/cliente-2.svg', name: 'Plásticos Delta' },
  { src: '/images/logos/cliente-3.svg', name: 'Alimentos Norte' },
  { src: '/images/logos/cliente-4.svg', name: 'Textil Andina' },
  { name: 'Envases del Plata' },
  { name: 'Forja Cuyo' },
]

const erps = [
  { name: 'SAP Business One' },
  { name: 'Tango Gestión' },
  { name: 'Odoo' },
  { name: 'Microsoft Dynamics' },
  { name: 'Protheus' },
]

const sensors = [{ name: 'Modbus' }, { name: 'OPC UA' }, { name: 'MQTT' }, { name: 'PLC Siemens' }]

export const examples: I18n<LogosBlock[]> = {
  es: [
    {
      type: 'logos',
      id: 'logos-marquee',
      variant: 'marquee',
      heading: 'Plantas que operan con Vertio y los ERP a los que nos conectamos',
      stat: '+40 plantas industriales',
      logos: plants,
      logosSecondary: erps,
      rowLabels: ['Plantas', 'ERP'],
    },
    {
      type: 'logos',
      id: 'logos-grid',
      variant: 'grid',
      heading: '¿Tu sistema está acá? Nos conectamos sin reemplazar nada',
      logos: erps,
      logosSecondary: sensors,
      rowLabels: ['ERP', 'Protocolos de máquina'],
    },
    {
      type: 'logos',
      id: 'logos-checker',
      variant: 'checker',
      heading: 'Plantas que ya operan con datos',
      stat: '+40 plantas en Argentina, Chile y Uruguay',
      logos: plants,
    },
  ],
  en: [
    {
      type: 'logos',
      id: 'logos-marquee',
      variant: 'marquee',
      heading: 'Plants running on Vertio and the ERPs we connect to',
      stat: '+40 industrial plants',
      logos: plants,
      logosSecondary: erps,
      rowLabels: ['Plants', 'ERP'],
    },
    {
      type: 'logos',
      id: 'logos-grid',
      variant: 'grid',
      heading: 'Is your system here? We connect without replacing anything',
      logos: erps,
      logosSecondary: sensors,
      rowLabels: ['ERP', 'Machine protocols'],
    },
    {
      type: 'logos',
      id: 'logos-checker',
      variant: 'checker',
      heading: 'Plants already running on data',
      stat: '+40 plants in Argentina, Chile and Uruguay',
      logos: plants,
    },
  ],
}
