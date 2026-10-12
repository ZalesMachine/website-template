import type { ProblemBlock } from '@/config/blocks/problem'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'problem',
  name: { es: 'Problema', en: 'Problem' },
  when: {
    es: 'Antes de la solución, para que el visitante lea sus propios dolores y piense "esto me pasa a mí".',
    en: 'Before the solution, so visitors read their own pains and think "this is happening to me".',
  },
  origin: 'Cliente',
}

export const examples: I18n<ProblemBlock[]> = {
  es: [
    {
      type: 'problem',
      id: 'problem-grid',
      eyebrow: 'El problema',
      heading: { before: 'Querés saber qué pasa en tu planta. ', highlight: 'El problema es cómo', after: '.' },
      lede: 'Tres formas de conseguir el dato de producción. Las tres te dejan mirando el número cuando ya no se puede corregir.',
      items: [
        {
          label: 'Planillas por turno',
          text: 'Cada supervisor carga la suya al final del turno, de memoria. Ninguna coincide con la del otro y nadie sabe cuál tiene razón.',
          detail: 'el dato llega con una semana de atraso',
        },
        {
          label: 'Módulo de producción del ERP',
          text: 'Seis meses de implementación, consultores por hora y un sistema que el piso de planta no usa porque cargar una parada lleva cuatro pantallas.',
          detail: 'USD 40K antes de ver un número',
        },
        {
          label: 'Un analista de datos',
          text: 'Arma un tablero excelente con lo que encuentra. Pero lo que encuentra sigue siendo la planilla de cada supervisor.',
          detail: 'mejor tablero, mismo dato malo',
        },
      ],
      verdict: { before: 'Las tres arrancan del dato que ya está mal. ', highlight: 'Nosotros lo capturamos donde pasa.' },
    },
    {
      type: 'problem',
      id: 'problem-bento',
      variant: 'bento',
      background: 'sonar',
      eyebrow: 'Lo que vemos en cada relevamiento',
      heading: { before: 'La mayoría de las plantas ', highlight: 'opera a ciegas', after: ' sin saberlo.' },
      items: [
        {
          label: 'El costo real llega tarde',
          text: 'El costo por unidad se sabe a fin de mes, cuando el lote ya salió y la decisión ya se tomó con el número viejo.',
          icon: 'calculator',
        },
        {
          label: 'Paradas sin explicar',
          text: 'La máquina paró cuatro horas y nadie puede decir por qué con certeza.',
          icon: 'alarm',
        },
        {
          label: 'Scrap que no se ve',
          text: 'El desperdicio se estima, no se mide, así que nunca aparece en el costo.',
          icon: 'eye-off',
        },
        {
          label: 'Todo depende de una persona',
          text: 'El que entiende los números se toma vacaciones y la operación entera queda sin saber cómo viene el mes.',
          icon: 'users',
        },
      ],
    },
    {
      type: 'problem',
      id: 'problem-fluid',
      background: 'fluid',
      eyebrow: 'El problema',
      heading: { before: 'El dato está. ', highlight: 'Nadie lo junta', after: '.' },
      items: [
        { label: 'Planillas por turno', text: 'Cada supervisor carga la suya al final del turno, de memoria.', detail: 'una semana de atraso' },
        { label: 'Módulo del ERP', text: 'Seis meses de implementación y un sistema que el piso no usa.', detail: 'USD 40K antes del primer número' },
        { label: 'Un analista', text: 'Arma un buen tablero, pero con el mismo dato malo.', detail: 'mejor tablero, mismo dato' },
      ],
    },
    {
      type: 'problem',
      id: 'problem-wave',
      background: 'wave',
      eyebrow: 'El problema',
      heading: { before: 'La planta cambia todos los días. ', highlight: 'El reporte, una vez al mes', after: '.' },
      items: [
        { label: 'Planillas por turno', text: 'Cada supervisor carga la suya al final del turno, de memoria.', detail: 'una semana de atraso' },
        { label: 'Módulo del ERP', text: 'Seis meses de implementación y un sistema que el piso no usa.', detail: 'USD 40K antes del primer número' },
        { label: 'Un analista', text: 'Arma un buen tablero, pero con el mismo dato malo.', detail: 'mejor tablero, mismo dato' },
      ],
    },
    {
      type: 'problem',
      id: 'problem-spotlight',
      background: 'spotlight',
      eyebrow: 'El problema',
      heading: { before: 'Tres formas de medir. ', highlight: 'Las tres llegan tarde', after: '.' },
      items: [
        { label: 'Planillas por turno', text: 'Cada supervisor carga la suya al final del turno, de memoria.', detail: 'una semana de atraso' },
        { label: 'Módulo del ERP', text: 'Seis meses de implementación y un sistema que el piso no usa.', detail: 'USD 40K antes del primer número' },
        { label: 'Un analista', text: 'Arma un buen tablero, pero con el mismo dato malo.', detail: 'mejor tablero, mismo dato' },
      ],
    },
  ],
  en: [
    {
      type: 'problem',
      id: 'problem-grid',
      eyebrow: 'The problem',
      heading: { before: 'You want to know what happens on your floor. ', highlight: 'The problem is how', after: '.' },
      lede: 'Three ways to get production data. All three leave you looking at the number when it is too late to fix anything.',
      items: [
        {
          label: 'Spreadsheets per shift',
          text: 'Each supervisor fills in their own at the end of the shift, from memory. None match, and nobody knows which one is right.',
          detail: 'the data arrives a week late',
        },
        {
          label: 'The ERP production module',
          text: 'Six months of rollout, consultants by the hour and a system the floor does not use because logging a stop takes four screens.',
          detail: 'USD 40K before you see a number',
        },
        {
          label: 'A data analyst',
          text: 'They build a great dashboard with what they find. But what they find is still each supervisor’s spreadsheet.',
          detail: 'better dashboard, same bad data',
        },
      ],
      verdict: { before: 'All three start from data that is already wrong. ', highlight: 'We capture it where it happens.' },
    },
    {
      type: 'problem',
      id: 'problem-bento',
      variant: 'bento',
      background: 'sonar',
      eyebrow: 'What we find in every site survey',
      heading: { before: 'Most plants ', highlight: 'run blind', after: ' without knowing it.' },
      items: [
        {
          label: 'The real cost shows up late',
          text: 'Cost per unit is known at month end, after the batch shipped and the decision was made with the old number.',
          icon: 'calculator',
        },
        {
          label: 'Unexplained stops',
          text: 'The machine stopped for four hours and nobody can say why with any certainty.',
          icon: 'alarm',
        },
        {
          label: 'Invisible scrap',
          text: 'Waste is estimated, not measured, so it never shows up in the cost.',
          icon: 'eye-off',
        },
        {
          label: 'Everything depends on one person',
          text: 'The one who understands the numbers goes on vacation and the whole operation loses track of the month.',
          icon: 'users',
        },
      ],
    },
    {
      type: 'problem',
      id: 'problem-fluid',
      background: 'fluid',
      eyebrow: 'The problem',
      heading: { before: 'The data is there. ', highlight: 'Nobody collects it', after: '.' },
      items: [
        { label: 'Per-shift spreadsheets', text: 'Each supervisor fills in their own at the end of the shift, from memory.', detail: 'a week behind' },
        { label: 'ERP module', text: 'Six months of rollout and a system the floor does not use.', detail: 'USD 40K before the first number' },
        { label: 'An analyst', text: 'Builds a good dashboard, but on the same bad data.', detail: 'better dashboard, same data' },
      ],
    },
    {
      type: 'problem',
      id: 'problem-wave',
      background: 'wave',
      eyebrow: 'The problem',
      heading: { before: 'The plant changes every day. ', highlight: 'The report, once a month', after: '.' },
      items: [
        { label: 'Per-shift spreadsheets', text: 'Each supervisor fills in their own at the end of the shift, from memory.', detail: 'a week behind' },
        { label: 'ERP module', text: 'Six months of rollout and a system the floor does not use.', detail: 'USD 40K before the first number' },
        { label: 'An analyst', text: 'Builds a good dashboard, but on the same bad data.', detail: 'better dashboard, same data' },
      ],
    },
    {
      type: 'problem',
      id: 'problem-spotlight',
      background: 'spotlight',
      eyebrow: 'The problem',
      heading: { before: 'Three ways to measure. ', highlight: 'All three arrive late', after: '.' },
      items: [
        { label: 'Per-shift spreadsheets', text: 'Each supervisor fills in their own at the end of the shift, from memory.', detail: 'a week behind' },
        { label: 'ERP module', text: 'Six months of rollout and a system the floor does not use.', detail: 'USD 40K before the first number' },
        { label: 'An analyst', text: 'Builds a good dashboard, but on the same bad data.', detail: 'better dashboard, same data' },
      ],
    },
  ],
}
