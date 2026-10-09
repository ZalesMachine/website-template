import type { ComparisonMatrixBlock } from '@/config/blocks/comparison-matrix'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'comparisonMatrix',
  name: { es: 'Matriz de alternativas', en: 'Comparison matrix' },
  when: {
    es: 'Cuando el comprador compara tu oferta contra otras formas de resolver lo mismo (hacerlo en casa, una consultora, solo software) y conviene darle la tabla hecha.',
    en: 'When buyers weigh your offer against other ways of solving the same thing (in-house, a consultancy, software only) and you want to hand them the table.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<ComparisonMatrixBlock[]> = {
  es: [
    {
      type: 'comparisonMatrix',
      id: 'alternativas',
      eyebrow: 'Las alternativas',
      heading: { before: 'Comparado con ', highlight: 'las otras opciones' },
      lede: 'Cinco formas de saber qué produce tu planta. Esto es lo que queda afuera con cada una.',
      swipeHint: 'Deslizá para ver el resto',
      columns: [
        { name: 'Vertio', highlight: true },
        { name: 'Planillas de Excel' },
        { name: 'Módulo del ERP' },
        { name: 'Consultora' },
        { name: 'Software MES' },
      ],
      rows: [
        { criterion: 'Funciona en menos de un mes', cells: [true, true, false, 'parcial', false] },
        { criterion: 'Dato por turno, máquina y operario', cells: [true, 'a mano', false, 'una foto', true] },
        { criterion: 'Sin cambiar el ERP', cells: [true, true, false, true, 'partial'] },
        { criterion: 'Hardware de planta incluido', cells: [true, false, false, false, false] },
        { criterion: 'Alguien lo opera con tu equipo', cells: [true, false, false, true, 'partial'] },
        { criterion: 'Te lo podés quedar', cells: [true, true, true, false, true] },
      ],
      note: 'Comparación hecha con lo que vemos en plantas de 30 a 300 personas.',
    },
    {
      type: 'comparisonMatrix',
      id: 'alternativas-compacta',
      heading: { before: 'Vertio contra ', highlight: 'hacerlo en casa' },
      swipeHint: 'Deslizá para ver el resto',
      pin: false,
      columns: [{ name: 'Vertio', highlight: true }, { name: 'Equipo propio' }, { name: 'No medir' }],
      rows: [
        { criterion: 'Primer reporte', cells: ['semana 3', 'mes 4', false] },
        { criterion: 'Costo fijo nuevo', cells: [false, true, false] },
        { criterion: 'Depende de una persona', cells: [false, true, true] },
        { criterion: 'Scrap medido, no estimado', cells: [true, 'partial', false] },
      ],
    },
  ],
  en: [
    {
      type: 'comparisonMatrix',
      id: 'alternatives',
      eyebrow: 'The alternatives',
      heading: { before: 'Compared with ', highlight: 'the other options' },
      lede: 'Five ways to know what your plant produces. This is what each one leaves out.',
      swipeHint: 'Swipe to see the rest',
      columns: [
        { name: 'Vertio', highlight: true },
        { name: 'Excel sheets' },
        { name: 'ERP module' },
        { name: 'Consultancy' },
        { name: 'MES software' },
      ],
      rows: [
        { criterion: 'Running in under a month', cells: [true, true, false, 'partly', false] },
        { criterion: 'Data per shift, machine and operator', cells: [true, 'by hand', false, 'a snapshot', true] },
        { criterion: 'No ERP change', cells: [true, true, false, true, 'partial'] },
        { criterion: 'Plant hardware included', cells: [true, false, false, false, false] },
        { criterion: 'Someone runs it with your team', cells: [true, false, false, true, 'partial'] },
        { criterion: 'You can keep it', cells: [true, true, true, false, true] },
      ],
      note: 'Comparison based on what we see in plants of 30 to 300 people.',
    },
    {
      type: 'comparisonMatrix',
      id: 'alternatives-compact',
      heading: { before: 'Vertio versus ', highlight: 'doing it in-house' },
      swipeHint: 'Swipe to see the rest',
      pin: false,
      columns: [{ name: 'Vertio', highlight: true }, { name: 'In-house team' }, { name: 'Not measuring' }],
      rows: [
        { criterion: 'First report', cells: ['week 3', 'month 4', false] },
        { criterion: 'New fixed cost', cells: [false, true, false] },
        { criterion: 'Depends on one person', cells: [false, true, true] },
        { criterion: 'Scrap measured, not estimated', cells: [true, 'partial', false] },
      ],
    },
  ],
}
