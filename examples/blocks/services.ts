import type { ServicesBlock } from '@/config/blocks/services'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'services',
  name: { es: 'Servicios', en: 'Services' },
  when: {
    es: 'Cuando hay más de una cosa para contratar: dice QUÉ se compra, después de que la solución explicó cómo funciona.',
    en: 'When there is more than one thing to buy: it says WHAT is purchased, after the solution explained how it works.',
  },
  origin: 'Cliente',
}

export const examples: I18n<ServicesBlock[]> = {
  es: [
    {
      type: 'services',
      id: 'services-icons',
      eyebrow: 'Servicios',
      heading: { before: 'Lo que ', highlight: 'contratás' },
      lede: 'Tres piezas que se compran por separado. La mayoría arranca por la implementación de una línea.',
      items: [
        {
          title: 'Implementación',
          text: 'Relevamiento de planta, instalación de sensores y terminales, y conexión con tu ERP.',
          bullets: ['Relevamiento sin costo', 'Hardware incluido', 'Operativo en 3 semanas'],
          accent: 'primary',
          icon: 'wrench',
        },
        {
          title: 'Operación mensual',
          text: 'Mantenemos el sistema, ajustamos los tableros y capacitamos a los turnos nuevos.',
          bullets: ['Soporte en horario de planta', 'Ajustes ilimitados', 'Sin contrato mínimo'],
          accent: 'secondary',
          icon: 'settings',
        },
        {
          title: 'Análisis a demanda',
          text: 'Cuando aparece una pregunta que los tableros no responden, la respondemos nosotros.',
          bullets: ['Informes puntuales', 'Rentabilidad por línea'],
          accent: 'tertiary',
          icon: 'bar-chart',
        },
      ],
    },
    {
      type: 'services',
      id: 'services-four',
      eyebrow: 'Módulos',
      heading: { before: 'Cuatro módulos, ', highlight: 'una sola base' },
      items: [
        { title: 'Producción por turno', text: 'Piezas buenas, scrap y paradas, por turno y por operario.', accent: 'primary', icon: 'factory' },
        { title: 'Costo por unidad', text: 'El costo real de cada pieza, todos los días y no a fin de mes.', accent: 'secondary', icon: 'calculator' },
        { title: 'Mantenimiento', text: 'Alertas cuando una máquina se sale de rango, antes de que pare.', accent: 'tertiary', icon: 'alarm' },
        { title: 'Calidad', text: 'Rechazos por lote, con la causa cargada en el piso y no después.', accent: 'primary', icon: 'badge-check' },
      ],
    },
    {
      type: 'services',
      id: 'services-logos',
      eyebrow: 'Unidades',
      heading: { before: 'Dos unidades, ', highlight: 'un mismo equipo' },
      items: [
        {
          title: 'Vertio Planta',
          text: 'La capa de datos de producción: captura, consolidación y tableros.',
          bullets: ['Para pymes de 1 a 8 líneas', 'Sin reemplazar el ERP'],
          accent: 'primary',
          logo: { src: '/images/logo.svg', alt: 'Vertio Planta' },
        },
        {
          title: 'Vertio Mantenimiento',
          text: 'Mantenimiento predictivo sobre los mismos sensores, sin sumar hardware.',
          bullets: ['Alertas por vibración y temperatura', 'Historial por máquina'],
          accent: 'secondary',
          logo: { src: '/images/logo.svg', alt: 'Vertio Mantenimiento' },
        },
      ],
    },
  ],
  en: [
    {
      type: 'services',
      id: 'services-icons',
      eyebrow: 'Services',
      heading: { before: 'What you ', highlight: 'buy' },
      lede: 'Three pieces sold separately. Most plants start with implementing one line.',
      items: [
        {
          title: 'Implementation',
          text: 'Plant assessment, sensor and terminal install, and the connection to your ERP.',
          bullets: ['Free assessment', 'Hardware included', 'Live in 3 weeks'],
          accent: 'primary',
          icon: 'wrench',
        },
        {
          title: 'Monthly operation',
          text: 'We maintain the system, tune the dashboards and train new shifts.',
          bullets: ['Support during plant hours', 'Unlimited adjustments', 'No minimum contract'],
          accent: 'secondary',
          icon: 'settings',
        },
        {
          title: 'Analysis on demand',
          text: 'When a question comes up that the dashboards do not answer, we answer it.',
          bullets: ['One-off reports', 'Profitability per line'],
          accent: 'tertiary',
          icon: 'bar-chart',
        },
      ],
    },
    {
      type: 'services',
      id: 'services-four',
      eyebrow: 'Modules',
      heading: { before: 'Four modules, ', highlight: 'one single base' },
      items: [
        { title: 'Output per shift', text: 'Good parts, scrap and downtime, per shift and per operator.', accent: 'primary', icon: 'factory' },
        { title: 'Cost per unit', text: 'The real cost of every part, every day and not at month end.', accent: 'secondary', icon: 'calculator' },
        { title: 'Maintenance', text: 'Alerts when a machine drifts out of range, before it stops.', accent: 'tertiary', icon: 'alarm' },
        { title: 'Quality', text: 'Rejects per batch, with the cause logged on the floor and not later.', accent: 'primary', icon: 'badge-check' },
      ],
    },
    {
      type: 'services',
      id: 'services-logos',
      eyebrow: 'Units',
      heading: { before: 'Two units, ', highlight: 'one team' },
      items: [
        {
          title: 'Vertio Plant',
          text: 'The production data layer: capture, consolidation and dashboards.',
          bullets: ['For SMEs with 1 to 8 lines', 'Without replacing the ERP'],
          accent: 'primary',
          logo: { src: '/images/logo.svg', alt: 'Vertio Plant' },
        },
        {
          title: 'Vertio Maintenance',
          text: 'Predictive maintenance on the same sensors, with no extra hardware.',
          bullets: ['Vibration and temperature alerts', 'History per machine'],
          accent: 'secondary',
          logo: { src: '/images/logo.svg', alt: 'Vertio Maintenance' },
        },
      ],
    },
  ],
}
