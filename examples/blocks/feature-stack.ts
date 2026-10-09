import type { FeatureStackBlock } from '@/config/blocks/feature-stack'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'featureStack',
  name: { es: 'Piezas del sistema', en: 'Feature stack' },
  when: {
    es: 'Para mostrar las piezas concretas que componen la oferta, cada una con qué hace, por qué conviene y un dato que lo prueba.',
    en: 'To show the concrete pieces behind the offer, each with what it does, why it helps and a figure that proves it.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<FeatureStackBlock[]> = {
  es: [
    {
      type: 'featureStack',
      id: 'stack',
      eyebrow: 'Lo que instalamos',
      heading: { before: 'Cuatro piezas, ', highlight: 'en orden de proceso' },
      items: [
        {
          id: 'line-sensor',
          title: 'Captura en máquina',
          does: 'Registra ciclos, paradas y velocidad directo de la máquina, sin que nadie anote nada.',
          helps: 'Se termina la planilla del supervisor y la discusión sobre cuál número es el bueno.',
          proof: '0,3 % de diferencia contra conteo manual',
        },
        {
          id: 'floor-terminal',
          title: 'Terminal de piso',
          does: 'El operario marca la causa de cada parada con dos toques, en el momento.',
          helps: 'Las paradas dejan de ser "sin explicar" y se pueden atacar por causa.',
          proof: '92 % de paradas con causa al mes 2',
        },
        {
          id: 'erp-bridge',
          title: 'Conexión al ERP',
          does: 'Lee órdenes y materiales del ERP que ya tenés, sin reemplazarlo.',
          helps: 'Cruzás lo producido con lo planificado sin exportar nada a mano.',
          proof: 'Conectado a 6 ERPs distintos',
        },
        {
          id: 'shift-report',
          title: 'Reporte por turno',
          does: 'Llega al final de cada turno con producción, scrap y paradas por máquina y operario.',
          helps: 'El costo real por unidad se sabe esa misma semana, no a fin de mes.',
          proof: 'Primer reporte en la semana 3',
        },
      ],
    },
  ],
  en: [
    {
      type: 'featureStack',
      id: 'stack',
      eyebrow: 'What we install',
      heading: { before: 'Four pieces, ', highlight: 'in process order' },
      items: [
        {
          id: 'line-sensor',
          title: 'Machine capture',
          does: 'Logs cycles, stops and speed straight from the machine, with nobody writing anything down.',
          helps: 'No more supervisor spreadsheet, and no more arguing over which number is right.',
          proof: '0.3% gap against manual count',
        },
        {
          id: 'floor-terminal',
          title: 'Floor terminal',
          does: 'The operator logs the cause of each stop with two taps, on the spot.',
          helps: 'Stops are no longer "unexplained" and can be tackled by cause.',
          proof: '92% of stops with a cause by month 2',
        },
        {
          id: 'erp-bridge',
          title: 'ERP connection',
          does: 'Reads orders and materials from the ERP you already have, without replacing it.',
          helps: 'You match produced against planned without exporting anything by hand.',
          proof: 'Connected to 6 different ERPs',
        },
        {
          id: 'shift-report',
          title: 'Per-shift report',
          does: 'Arrives at the end of each shift with output, scrap and stops per machine and operator.',
          helps: 'The real unit cost is known that same week, not at month end.',
          proof: 'First report in week 3',
        },
      ],
    },
  ],
}
