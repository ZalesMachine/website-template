import type { ProcessBlock } from '@/config/blocks/process'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'process',
  name: { es: 'Proceso', en: 'Process' },
  when: {
    es: 'Cuando la duda es "qué pasa después de que firmo": el proceso entero, con quién ejecuta cada etapa y qué recibe el cliente.',
    en: 'When the doubt is "what happens after I sign": the whole process, with who runs each stage and what the client gets.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<ProcessBlock[]> = {
  es: [
    {
      type: 'process',
      id: 'proceso',
      eyebrow: 'Cómo funciona',
      heading: { before: 'De la firma al primer reporte, ', highlight: 'en tres semanas' },
      lede: 'Las cuatro etapas, con quién las hace y qué tenés en la mano al terminar cada una.',
      steps: [
        {
          name: 'Relevamiento',
          text: 'Recorremos la planta con tu jefe de producción y listamos qué máquinas conectar primero, según dónde se pierde más tiempo.',
          owner: 'Ingeniero de Vertio · día 1 a 3',
          deliverable: 'Mapa de la planta con prioridades',
        },
        {
          name: 'Instalación',
          text: 'Montamos los sensores y las terminales de piso sin parar la línea. Se hace en el cambio de turno.',
          owner: 'Técnicos de Vertio · semana 1',
          deliverable: 'Máquinas enviando datos',
        },
        {
          name: 'Conexión al ERP',
          text: 'Leemos órdenes de producción y materiales del ERP que ya tenés, para cruzar lo producido con lo planificado.',
          owner: 'Vertio y tu área de sistemas · semana 2',
          deliverable: 'Producción real contra planificada',
        },
        {
          name: 'Puesta en marcha',
          text: 'Tu equipo empieza a leer el reporte por turno. Lo revisamos juntos todos los días la primera semana.',
          owner: 'Tu equipo, con Vertio al lado · semana 3',
          deliverable: 'Reporte por turno, máquina y operario',
        },
      ],
    },
  ],
  en: [
    {
      type: 'process',
      id: 'process',
      eyebrow: 'How it works',
      heading: { before: 'From signing to the first report, ', highlight: 'in three weeks' },
      lede: 'The four stages, who does them and what you hold at the end of each one.',
      steps: [
        {
          name: 'Survey',
          text: 'We walk the plant with your production manager and list which machines to connect first, based on where most time is lost.',
          owner: 'Vertio engineer · days 1 to 3',
          deliverable: 'Plant map with priorities',
        },
        {
          name: 'Installation',
          text: 'We mount sensors and floor terminals without stopping the line. It happens during shift change.',
          owner: 'Vertio technicians · week 1',
          deliverable: 'Machines sending data',
        },
        {
          name: 'ERP connection',
          text: 'We read production orders and materials from the ERP you already have, to match what was produced against what was planned.',
          owner: 'Vertio and your IT team · week 2',
          deliverable: 'Actual versus planned production',
        },
        {
          name: 'Go-live',
          text: 'Your team starts reading the per-shift report. We review it together every day during the first week.',
          owner: 'Your team, with Vertio alongside · week 3',
          deliverable: 'Report per shift, machine and operator',
        },
      ],
    },
  ],
}
