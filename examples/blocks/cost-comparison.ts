import type { CostComparisonBlock } from '@/config/blocks/cost-comparison'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'costComparison',
  name: { es: 'Comparación de costos', en: 'Cost comparison' },
  when: {
    es: 'Cuando la objeción es "lo hago con gente propia": pone con números qué cuesta cada camino y quién lo opera.',
    en: 'When the objection is "I will do it with my own people": it puts numbers on what each path costs and who runs it.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<CostComparisonBlock[]> = {
  es: [
    {
      type: 'costComparison',
      id: 'costo',
      eyebrow: 'Tres formas de tener los datos',
      heading: { before: 'Contratar a alguien ', highlight: 'vs.', after: ' tener el sistema' },
      lede: 'El mismo reporte por turno, por tres caminos. Lo que cambia es quién lo opera y cuánto tardás en saber si sirve.',
      highlights: [
        { value: 'USD 21.000', label: 'de ahorro contra contratar, en el año 1', accent: 'primary' },
        { value: '3 meses', label: 'antes con el primer reporte', accent: 'secondary' },
        { value: 'USD 0', label: 'de inversión en sensores', accent: 'tertiary' },
      ],
      options: [
        {
          name: 'Vertio',
          price: 'USD 16.800',
          priceNote: 'año 1, planta chica',
          featured: true,
          rows: [
            { label: 'Primer reporte', value: 'Semana 3' },
            { label: 'Quién lo opera', value: 'Vertio, con tu equipo' },
            { label: 'Hardware', value: 'Incluido' },
            { label: 'Si se va quien lo hace', value: 'No pasa nada' },
          ],
          verdict: 'Datos desde el primer mes, sin sumar gente.',
        },
        {
          name: 'Vertio en tu equipo',
          price: 'USD 9.600',
          priceNote: 'año 1, más tus horas',
          rows: [
            { label: 'Primer reporte', value: 'Semana 5' },
            { label: 'Quién lo opera', value: 'Tu jefe de planta' },
            { label: 'Hardware', value: 'Incluido' },
            { label: 'Si se va quien lo hace', value: 'El sistema queda' },
          ],
          verdict: 'Para plantas con alguien que ya mira números.',
        },
        {
          name: 'Contratar un analista',
          price: 'USD 38.000',
          priceNote: 'año 1, sueldo y cargas',
          dimmed: true,
          rows: [
            { label: 'Primer reporte', value: 'Mes 4' },
            { label: 'Quién lo opera', value: 'La persona que contrates' },
            { label: 'Hardware', value: 'Aparte' },
            { label: 'Si se va quien lo hace', value: 'Se va con la persona' },
          ],
          verdict: 'Depende de a quién contrates.',
        },
      ],
      note: 'Cifras vigentes a octubre de 2026.',
    },
    {
      type: 'costComparison',
      id: 'costo-simple',
      heading: { before: 'Lo que cuesta ', highlight: 'no medir' },
      options: [
        {
          name: 'Con Vertio',
          price: 'USD 1.400 por mes',
          featured: true,
          rows: [
            { label: 'Scrap', value: 'Medido por turno' },
            { label: 'Paradas', value: 'Con causa registrada' },
          ],
        },
        {
          name: 'Sin medir',
          price: 'USD 0 por mes',
          dimmed: true,
          rows: [
            { label: 'Scrap', value: 'Estimado a fin de mes' },
            { label: 'Paradas', value: 'Sin explicación' },
          ],
        },
      ],
    },
  ],
  en: [
    {
      type: 'costComparison',
      id: 'cost',
      eyebrow: 'Three ways to have the data',
      heading: { before: 'Hiring someone ', highlight: 'vs.', after: ' having the system' },
      lede: 'The same per-shift report, three ways. What changes is who runs it and how long until you know it works.',
      highlights: [
        { value: 'USD 21,000', label: 'saved against hiring, in year 1', accent: 'primary' },
        { value: '3 months', label: 'earlier first report', accent: 'secondary' },
        { value: 'USD 0', label: 'invested in sensors', accent: 'tertiary' },
      ],
      options: [
        {
          name: 'Vertio',
          price: 'USD 16,800',
          priceNote: 'year 1, small plant',
          featured: true,
          rows: [
            { label: 'First report', value: 'Week 3' },
            { label: 'Who runs it', value: 'Vertio, with your team' },
            { label: 'Hardware', value: 'Included' },
            { label: 'If the person leaves', value: 'Nothing happens' },
          ],
          verdict: 'Data from month one, without adding headcount.',
        },
        {
          name: 'Vertio in your team',
          price: 'USD 9,600',
          priceNote: 'year 1, plus your hours',
          rows: [
            { label: 'First report', value: 'Week 5' },
            { label: 'Who runs it', value: 'Your plant manager' },
            { label: 'Hardware', value: 'Included' },
            { label: 'If the person leaves', value: 'The system stays' },
          ],
          verdict: 'For plants with someone who already reads numbers.',
        },
        {
          name: 'Hiring an analyst',
          price: 'USD 38,000',
          priceNote: 'year 1, salary and taxes',
          dimmed: true,
          rows: [
            { label: 'First report', value: 'Month 4' },
            { label: 'Who runs it', value: 'Whoever you hire' },
            { label: 'Hardware', value: 'Separate' },
            { label: 'If the person leaves', value: 'It leaves with them' },
          ],
          verdict: 'Depends on who you hire.',
        },
      ],
      note: 'Figures as of October 2026.',
    },
    {
      type: 'costComparison',
      id: 'cost-simple',
      heading: { before: 'What it costs ', highlight: 'not to measure' },
      options: [
        {
          name: 'With Vertio',
          price: 'USD 1,400 per month',
          featured: true,
          rows: [
            { label: 'Scrap', value: 'Measured per shift' },
            { label: 'Downtime', value: 'With a logged cause' },
          ],
        },
        {
          name: 'Not measuring',
          price: 'USD 0 per month',
          dimmed: true,
          rows: [
            { label: 'Scrap', value: 'Estimated at month end' },
            { label: 'Downtime', value: 'Unexplained' },
          ],
        },
      ],
    },
  ],
}
