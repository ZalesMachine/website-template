import type { LimitsBlock } from '@/config/blocks/limits'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'limits',
  name: { es: 'Qué obtenés y qué no hacemos', en: 'What you get and what we do not do' },
  when: {
    es: 'Cuando hay una pregunta incómoda sobre el alcance (qué no se entrega, qué no hacen): primero lo que se gana, después los límites con su por qué.',
    en: 'When there is an awkward question about scope (what is not handed over, what you do not do): first what they get, then the limits with their reason.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<LimitsBlock[]> = {
  es: [
    {
      type: 'limits',
      id: 'alcance',
      eyebrow: 'Lo que obtenés',
      heading: { before: 'Con Vertio arrancás ', highlight: 'desde lo que ya aprendimos' },
      lede: 'Cuarenta plantas medidas, disponibles desde el primer día. No arrancás de cero.',
      included: {
        title: 'A qué accedés',
        items: [
          {
            title: 'Sabés si tu OEE es bueno o malo',
            text: 'Tus números se comparan contra plantas de tu rubro y tu tamaño. Un 64 % suelto no dice nada; contra esa base, sí.',
          },
          {
            title: 'Sabés qué parada atacar primero',
            text: 'Las causas más caras de cada tipo de máquina, ordenadas por lo que cuestan en tu planta.',
          },
          {
            title: 'No pagás dos veces la integración',
            text: 'Si tu ERP ya está entre los que conectamos, la conexión está hecha y no se cotiza aparte.',
          },
        ],
        note: 'La base comparativa se consulta desde Vertio. No se exporta: es lo que hace que el abono valga lo que vale.',
      },
      aside: {
        title: 'Tus datos son tuyos',
        text: 'Lo que se mide en tu planta lo podés exportar cuando quieras, en planilla o por API. Si dejás Vertio, te lo llevás.',
      },
      excluded: {
        title: 'No lo hacemos',
        items: [
          {
            title: 'Reemplazar tu ERP',
            text: 'Nos conectamos al que tenés. Cambiar de ERP es otro proyecto, más largo y más riesgoso, y no es lo que resuelve el problema.',
          },
          {
            title: 'Plantas de proceso continuo',
            text: 'Refinerías o papeleras miden distinto. Todavía no tenemos casos para mostrar, así que no lo vendemos.',
          },
        ],
      },
    },
  ],
  en: [
    {
      type: 'limits',
      id: 'scope',
      eyebrow: 'What you get',
      heading: { before: 'With Vertio you start ', highlight: 'from what we already learned' },
      lede: 'Forty measured plants, available from day one. You do not start from zero.',
      included: {
        title: 'What you get access to',
        items: [
          {
            title: 'You know whether your OEE is good or bad',
            text: 'Your numbers are compared against plants of your industry and size. A 64% on its own says nothing; against that base, it does.',
          },
          {
            title: 'You know which stop to tackle first',
            text: 'The most expensive causes for each machine type, ranked by what they cost in your plant.',
          },
          {
            title: 'You do not pay twice for integration',
            text: 'If your ERP is already one we connect to, the connection is done and is not quoted separately.',
          },
        ],
        note: 'The benchmark base is queried from inside Vertio. It is not exported: it is what makes the fee worth what it costs.',
      },
      aside: {
        title: 'Your data is yours',
        text: 'What gets measured in your plant can be exported whenever you want, as a spreadsheet or via API. If you leave Vertio, you take it with you.',
      },
      excluded: {
        title: 'We do not do',
        items: [
          {
            title: 'Replace your ERP',
            text: 'We connect to the one you have. Switching ERPs is a different project, longer and riskier, and it is not what solves the problem.',
          },
          {
            title: 'Continuous-process plants',
            text: 'Refineries or paper mills measure differently. We do not have cases to show yet, so we do not sell it.',
          },
        ],
      },
    },
  ],
}
