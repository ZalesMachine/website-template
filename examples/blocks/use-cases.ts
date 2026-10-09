import type { UseCasesBlock } from '@/config/blocks/use-cases'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'useCases',
  name: { es: 'Casos de uso', en: 'Use cases' },
  when: {
    es: 'Antes de la lista de componentes o plataformas: qué logra el cliente con esto, contado como resultados.',
    en: 'Before the list of components or platforms: what the client achieves with it, told as outcomes.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<UseCasesBlock[]> = {
  es: [
    {
      type: 'useCases',
      id: 'casos-de-uso',
      eyebrow: 'Casos de uso',
      heading: { before: 'Qué podés hacer ', highlight: 'con Vertio' },
      lede: 'Cinco cosas concretas, cada una con lo que hacés y lo que te ahorrás.',
      items: [
        {
          title: 'Saber el costo real por unidad esa misma semana',
          text: 'Producción, scrap y horas por turno, cruzados con los materiales del ERP. El cierre deja de ser una sorpresa a fin de mes.',
          accent: 'primary',
        },
        {
          title: 'Encontrar la máquina que frena la línea',
          text: 'Paradas con causa y duración, ordenadas por lo que cuestan. Atacás la primera de la lista y no la que más ruido hace.',
          accent: 'primary',
        },
        {
          title: 'Comparar turnos sin discutir de quién es el Excel',
          text: 'Un solo dato, una sola fuente. La reunión de producción empieza en la decisión y no en cuál número es el bueno.',
          accent: 'secondary',
        },
        {
          title: 'Planificar con lo que la planta produce de verdad',
          text: 'La capacidad real por línea, no la de la ficha técnica. Los plazos que le das al cliente salen de ahí.',
          accent: 'secondary',
        },
        {
          title: 'Que la operación no dependa de una persona',
          text: 'El que entiende los números se va de vacaciones y el reporte sigue llegando igual, todos los días, a todos los que lo necesitan.',
          accent: 'tertiary',
        },
      ],
    },
  ],
  en: [
    {
      type: 'useCases',
      id: 'use-cases',
      eyebrow: 'Use cases',
      heading: { before: 'What you can do ', highlight: 'with Vertio' },
      lede: 'Five concrete things, each with what you do and what you save.',
      items: [
        {
          title: 'Know the real unit cost that same week',
          text: 'Output, scrap and hours per shift, matched with ERP materials. Month-end close stops being a surprise.',
          accent: 'primary',
        },
        {
          title: 'Find the machine that slows the line',
          text: 'Stops with cause and duration, ranked by what they cost. You tackle the top of the list, not the loudest one.',
          accent: 'primary',
        },
        {
          title: 'Compare shifts without arguing over whose spreadsheet it is',
          text: 'One number, one source. The production meeting starts with the decision, not with which number is right.',
          accent: 'secondary',
        },
        {
          title: 'Plan with what the plant actually produces',
          text: 'Real capacity per line, not the spec sheet figure. The lead times you give customers come from there.',
          accent: 'secondary',
        },
        {
          title: 'Keep operations from depending on one person',
          text: 'The person who understands the numbers goes on vacation and the report keeps arriving, every day, to everyone who needs it.',
          accent: 'tertiary',
        },
      ],
    },
  ],
}
