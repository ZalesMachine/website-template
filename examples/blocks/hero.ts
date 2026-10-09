import type { HeroBlock } from '@/config/blocks/hero'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'hero',
  name: { es: 'Hero', en: 'Hero' },
  when: {
    es: 'Siempre, primero: dice qué hacés, para quién y qué gana en cinco segundos, con el único h1 de la página.',
    en: 'Always, first: says what you do, for whom and what they get in five seconds, with the only h1 on the page.',
  },
  origin: 'Cliente',
}

const booking = { href: 'https://calendly.com/vertio/diagnostico', external: true }

export const examples: I18n<HeroBlock[]> = {
  es: [
    {
      type: 'hero',
      id: 'hero-aura',
      eyebrow: 'Datos de producción',
      heading: { before: 'Tu planta genera datos todos los días. ', highlight: 'Nadie los está mirando', after: '.' },
      sub: 'Instalamos la capa de datos que te dice qué produjo cada turno, cada máquina y cada operario. Sin reemplazar tu ERP y sin sumar gente a administración.',
      cta: { label: 'Pedir diagnóstico', ...booking },
      ctaSecondary: { label: 'Ver cómo funciona', href: '#solution' },
      proof: [
        { value: '+40', label: 'plantas industriales' },
        { value: '3 semanas', label: 'para estar operativo' },
        { value: '-18%', label: 'de scrap promedio el primer trimestre' },
      ],
    },
    {
      type: 'hero',
      id: 'hero-kinetic',
      background: 'kinetic',
      stagger: true,
      eyebrow: 'Para pymes industriales',
      heading: { before: 'Sabé qué produjo ', highlight: 'cada turno', after: ' antes de que cierre el mes.' },
      sub: [
        'Sensores en las máquinas, terminales en el piso y un tablero que se lee en dos minutos.',
        'El costo real por unidad deja de ser una estimación de fin de mes.',
      ],
      cta: { label: 'Pedir diagnóstico', ...booking },
      note: 'El relevamiento no tiene costo. Respondemos en menos de 24 horas hábiles.',
      proof: [
        { value: '1.200', label: 'máquinas conectadas' },
        { value: '24 h', label: 'de datos por día, sin planillas' },
      ],
    },
    {
      type: 'hero',
      id: 'hero-channels',
      background: 'none',
      eyebrow: 'Se conecta con lo que ya tenés',
      heading: { before: 'No cambies de ERP. ', highlight: 'Conectalo a tu planta', after: '.' },
      sub: 'Leemos el dato de tus máquinas y lo cruzamos con el ERP que ya usás. Nadie aprende un sistema nuevo.',
      cta: { label: 'Pedir diagnóstico', ...booking },
      note: 'Si tu ERP no tiene API, leemos su base de datos directo.',
      channels: {
        heading: 'Sistemas y protocolos con los que ya trabajamos',
        logos: [
          { name: 'SAP Business One' },
          { name: 'Tango Gestión' },
          { name: 'Odoo' },
          { name: 'Protheus' },
          { name: 'Siemens S7' },
          { name: 'Allen-Bradley' },
          { name: 'Modbus' },
          { name: 'OPC UA' },
        ],
      },
    },
  ],
  en: [
    {
      type: 'hero',
      id: 'hero-aura',
      eyebrow: 'Production data',
      heading: { before: 'Your plant generates data every day. ', highlight: 'Nobody is looking at it', after: '.' },
      sub: 'We install the data layer that tells you what each shift, each machine and each operator produced. Without replacing your ERP and without adding admin headcount.',
      cta: { label: 'Book a diagnosis', ...booking },
      ctaSecondary: { label: 'See how it works', href: '#solution' },
      proof: [
        { value: '+40', label: 'industrial plants' },
        { value: '3 weeks', label: 'to go live' },
        { value: '-18%', label: 'average scrap in the first quarter' },
      ],
    },
    {
      type: 'hero',
      id: 'hero-kinetic',
      background: 'kinetic',
      stagger: true,
      eyebrow: 'For industrial SMEs',
      heading: { before: 'Know what ', highlight: 'every shift', after: ' produced before the month closes.' },
      sub: [
        'Sensors on the machines, terminals on the floor and a dashboard you read in two minutes.',
        'The real cost per unit stops being an end-of-month estimate.',
      ],
      cta: { label: 'Book a diagnosis', ...booking },
      note: 'The site survey is free. We reply within one business day.',
      proof: [
        { value: '1,200', label: 'connected machines' },
        { value: '24 h', label: 'of data per day, no spreadsheets' },
      ],
    },
    {
      type: 'hero',
      id: 'hero-channels',
      background: 'none',
      eyebrow: 'Works with what you already have',
      heading: { before: 'Keep your ERP. ', highlight: 'Connect it to your plant', after: '.' },
      sub: 'We read the data from your machines and match it with the ERP you already use. Nobody learns a new system.',
      cta: { label: 'Book a diagnosis', ...booking },
      note: 'If your ERP has no API, we read its database directly.',
      channels: {
        heading: 'Systems and protocols we already work with',
        logos: [
          { name: 'SAP Business One' },
          { name: 'Tango Gestión' },
          { name: 'Odoo' },
          { name: 'Protheus' },
          { name: 'Siemens S7' },
          { name: 'Allen-Bradley' },
          { name: 'Modbus' },
          { name: 'OPC UA' },
        ],
      },
    },
  ],
}
