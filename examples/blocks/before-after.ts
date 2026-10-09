import type { BeforeAfterBlock } from '@/config/blocks/before-after'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'beforeAfter',
  name: { es: 'Antes y después', en: 'Before and after' },
  when: {
    es: 'Para mostrar lo que NO hacés con una pieza concreta (un mail, un reporte) al lado de cómo lo hacés vos, con los errores y aciertos señalados.',
    en: 'To show what you do NOT do with a concrete artifact (an email, a report) next to how you do it, with mistakes and wins called out.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<BeforeAfterBlock[]> = {
  es: [
    {
      type: 'beforeAfter',
      id: 'antes-despues',
      eyebrow: 'Lo que no hacemos',
      heading: { before: 'El mismo reporte, ', highlight: 'dos formas de mandarlo' },
      lede: 'A la izquierda, el cierre de mes que recibe hoy un gerente de planta. A la derecha, lo que recibe con Vertio.',
      before: {
        label: 'Así no',
        caption: 'un cierre de mes real',
        from: 'Administración',
        title: 'Cierre de producción · septiembre',
        paragraphs: [
          [{ text: 'Hola, adjunto el cierre de producción del mes.' }],
          [
            {
              text: 'El scrap estimado fue de alrededor del 6 %, en línea con meses anteriores.',
              mark: 'bad',
              note: 'Estimado, no medido',
            },
          ],
          [
            { text: 'Hubo ' },
            { text: 'algunas paradas en la línea 2', mark: 'bad', note: 'Sin causa ni duración' },
            { text: ', que el supervisor está revisando.' },
          ],
          [
            {
              text: 'Cualquier duda sobre los números consultar con planta, ya que la planilla de cada turno se carga a mano.',
              mark: 'bad',
              note: 'Llega 30 días tarde',
            },
          ],
        ],
      },
      after: {
        label: 'Así sí',
        caption: 'el reporte de Vertio',
        from: 'Vertio · Reporte por turno',
        title: 'Turno noche · martes 14',
        meta: ['planta: Metalúrgica Sur · línea 2', 'turno: 22 a 6 h · 4 operarios'],
        paragraphs: [
          [
            { text: 'La línea 2 produjo ' },
            { text: '1.840 piezas', mark: 'good', note: 'Dato de máquina' },
            { text: ', 9 % menos que lo planificado.' },
          ],
          [
            { text: 'La diferencia sale de ' },
            { text: 'una parada de 52 minutos por cambio de matriz', mark: 'good', note: 'Con causa y duración' },
            { text: ' a las 2:10.' },
          ],
          [
            { text: 'Scrap del turno: ' },
            { text: '3,1 %, medido', mark: 'good', note: 'Llega esa misma mañana' },
            { text: '.' },
          ],
        ],
      },
    },
  ],
  en: [
    {
      type: 'beforeAfter',
      id: 'before-after',
      eyebrow: 'What we do not do',
      heading: { before: 'The same report, ', highlight: 'two ways to send it' },
      lede: 'On the left, the month-end close a plant manager gets today. On the right, what they get with Vertio.',
      before: {
        label: 'Not like this',
        caption: 'a real month-end close',
        from: 'Accounting',
        title: 'Production close · September',
        paragraphs: [
          [{ text: 'Hi, attached is the production close for the month.' }],
          [
            {
              text: 'Estimated scrap was around 6%, in line with previous months.',
              mark: 'bad',
              note: 'Estimated, not measured',
            },
          ],
          [
            { text: 'There were ' },
            { text: 'some stops on line 2', mark: 'bad', note: 'No cause, no duration' },
            { text: ', which the supervisor is looking into.' },
          ],
          [
            {
              text: 'For any questions about the numbers, check with the plant, since each shift sheet is filled in by hand.',
              mark: 'bad',
              note: 'Arrives 30 days late',
            },
          ],
        ],
      },
      after: {
        label: 'Like this',
        caption: 'the Vertio report',
        from: 'Vertio · Shift report',
        title: 'Night shift · Tuesday 14',
        meta: ['plant: Metalúrgica Sur · line 2', 'shift: 10 pm to 6 am · 4 operators'],
        paragraphs: [
          [
            { text: 'Line 2 produced ' },
            { text: '1,840 parts', mark: 'good', note: 'Machine data' },
            { text: ', 9% below plan.' },
          ],
          [
            { text: 'The gap comes from ' },
            { text: 'a 52-minute stop for a die change', mark: 'good', note: 'Cause and duration' },
            { text: ' at 2:10 am.' },
          ],
          [
            { text: 'Shift scrap: ' },
            { text: '3.1%, measured', mark: 'good', note: 'Arrives that same morning' },
            { text: '.' },
          ],
        ],
      },
    },
  ],
}
