import type { SolutionBlock } from '@/config/blocks/solution'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'solution',
  name: { es: 'Cómo funciona', en: 'How it works' },
  when: {
    es: 'Después de los diferenciales, para que el visitante pueda explicar en la reunión interna qué hacés y cómo, en tres pasos.',
    en: 'After the differentials, so visitors can explain in their internal meeting what you do and how, in three steps.',
  },
  origin: 'Cliente',
}

export const examples: I18n<SolutionBlock[]> = {
  es: [
    {
      type: 'solution',
      id: 'solution-layers',
      eyebrow: 'Cómo funciona',
      heading: { before: 'Tres capas que ', highlight: 'se potencian entre sí' },
      lede: 'Cada una sirve sola. Juntas es cuando la planta empieza a decidir con números en vez de con intuición.',
      layers: [
        { name: 'Captura', text: 'Sensores en las máquinas y terminales en el piso. El dato se registra donde pasa, no se transcribe después.' },
        { name: 'Consolidación', text: 'Todo converge en una sola base conectada a tu ERP. Una fuente, sin planillas paralelas.' },
        { name: 'Decisión', text: 'Tableros por turno, máquina y operario, con alertas cuando algo se sale de rango.' },
      ],
      outcome: 'Costo real por unidad, todos los días, sin sumar gente a administración',
    },
    {
      type: 'solution',
      id: 'solution-stepper',
      variant: 'stepper',
      eyebrow: 'Cómo funciona',
      heading: { before: 'De la máquina al tablero ', highlight: 'en el mismo turno' },
      layers: [
        {
          name: 'La máquina avisa',
          text: 'Cada parada, cada ciclo y cada pieza rechazada queda registrada con hora y operario, sin que nadie cargue nada.',
          visual: 'waveform',
        },
        {
          name: 'El turno se evalúa solo',
          text: 'Cruzamos lo producido con lo planificado y con el estándar de cada máquina. Lo que se sale de rango se marca.',
          visual: 'criteria',
        },
        {
          name: 'La semana mejora',
          text: 'El supervisor ve la causa de cada parada antes de la reunión del lunes, no después del cierre de mes.',
          visual: 'progress',
        },
      ],
      demo: {
        caption: 'Línea 2 · Turno noche',
        turns: [
          { speaker: 'Supervisor', side: 'left', text: '¿Por qué la línea 2 rindió 30% menos anoche?' },
          { speaker: 'Vertio', side: 'right', text: 'Paró 42 minutos a las 3:10 por cambio de matriz. El estándar es 15.' },
          { speaker: 'Supervisor', side: 'left', text: '¿Y el resto del turno?' },
          { speaker: 'Vertio', side: 'right', text: 'Ciclo normal. El scrap subió a 4,1% después del cambio y bajó a la hora.' },
        ],
        analyzingLabel: 'Cruzando con el plan del turno…',
        findings: [
          { label: 'Ciclo dentro del estándar', ok: true },
          { label: 'Parada registrada con causa', ok: true },
          { label: 'Cambio de matriz 27 min arriba', ok: false },
          { label: 'Scrap fuera de rango 1 h', ok: false },
        ],
      },
      outcomeLabel: 'En vivo',
      outcome: { before: 'Cada turno, ', highlight: 'el dato está antes que la pregunta', after: '.' },
    },
    {
      type: 'solution',
      id: 'solution-hub',
      variant: 'hub',
      eyebrow: 'Cómo funciona',
      heading: { before: 'Todo lo que pasa en tu planta, ', highlight: 'en un solo lugar' },
      lede: 'Entra el dato de cada máquina y cada sistema. Sale resuelto, listo para decidir.',
      hub: {
        inputs: [{ name: 'PLC Siemens' }, { name: 'Sensores' }, { name: 'Terminales' }, { name: 'Balanzas' }, { name: 'ERP' }],
        center: { sub: 'Capa de datos de producción' },
        outputs: [
          { label: 'Costo por unidad', icon: 'calculator' },
          { label: 'Paradas con causa', icon: 'alarm' },
          { label: 'Scrap medido', icon: 'gauge' },
          { label: 'Alertas por turno', icon: 'bell' },
        ],
        row: { label: 'Se conecta con', items: [{ name: 'SAP B1' }, { name: 'Tango' }, { name: 'Odoo' }, { name: 'Protheus' }] },
      },
      layers: [
        { name: 'Relevamiento', text: 'Una semana en tu planta para decidir qué medir y dónde.' },
        { name: 'Instalación', text: 'Sensores, terminales y conexión con el ERP, sin frenar la producción.' },
        { name: 'Calibración', text: 'Ajustamos con tu equipo hasta que el número coincide con la realidad.' },
      ],
      outcomeLabel: 'Operativo',
      outcome: 'En tres semanas, una línea completa midiendo sola.',
    },
  ],
  en: [
    {
      type: 'solution',
      id: 'solution-layers',
      eyebrow: 'How it works',
      heading: { before: 'Three layers that ', highlight: 'build on each other' },
      lede: 'Each one works alone. Together is when the plant starts deciding with numbers instead of gut feeling.',
      layers: [
        { name: 'Capture', text: 'Sensors on the machines and terminals on the floor. Data is recorded where it happens, not typed in later.' },
        { name: 'Consolidation', text: 'Everything flows into one database connected to your ERP. One source, no parallel spreadsheets.' },
        { name: 'Decision', text: 'Dashboards per shift, machine and operator, with alerts when something goes out of range.' },
      ],
      outcome: 'Real cost per unit, every day, without adding admin headcount',
    },
    {
      type: 'solution',
      id: 'solution-stepper',
      variant: 'stepper',
      eyebrow: 'How it works',
      heading: { before: 'From the machine to the dashboard ', highlight: 'in the same shift' },
      layers: [
        {
          name: 'The machine reports',
          text: 'Every stop, every cycle and every rejected part is logged with time and operator, without anyone typing anything.',
          visual: 'waveform',
        },
        {
          name: 'The shift gets scored',
          text: 'We compare output with the plan and with each machine’s standard. Anything out of range gets flagged.',
          visual: 'criteria',
        },
        {
          name: 'The week gets better',
          text: 'The supervisor sees the cause of every stop before Monday’s meeting, not after the month closes.',
          visual: 'progress',
        },
      ],
      demo: {
        caption: 'Line 2 · Night shift',
        turns: [
          { speaker: 'Supervisor', side: 'left', text: 'Why did line 2 produce 30% less last night?' },
          { speaker: 'Vertio', side: 'right', text: 'It stopped for 42 minutes at 3:10 for a die change. The standard is 15.' },
          { speaker: 'Supervisor', side: 'left', text: 'And the rest of the shift?' },
          { speaker: 'Vertio', side: 'right', text: 'Normal cycle. Scrap went up to 4.1% after the change and came back within the hour.' },
        ],
        analyzingLabel: 'Checking against the shift plan…',
        findings: [
          { label: 'Cycle within standard', ok: true },
          { label: 'Stop logged with cause', ok: true },
          { label: 'Die change 27 min over', ok: false },
          { label: 'Scrap out of range for 1 h', ok: false },
        ],
      },
      outcomeLabel: 'Live',
      outcome: { before: 'Every shift, ', highlight: 'the data is there before the question', after: '.' },
    },
    {
      type: 'solution',
      id: 'solution-hub',
      variant: 'hub',
      eyebrow: 'How it works',
      heading: { before: 'Everything that happens in your plant, ', highlight: 'in one place' },
      lede: 'Data from every machine and every system goes in. It comes out resolved, ready to act on.',
      hub: {
        inputs: [{ name: 'Siemens PLC' }, { name: 'Sensors' }, { name: 'Terminals' }, { name: 'Scales' }, { name: 'ERP' }],
        center: { sub: 'Production data layer' },
        outputs: [
          { label: 'Cost per unit', icon: 'calculator' },
          { label: 'Stops with a cause', icon: 'alarm' },
          { label: 'Measured scrap', icon: 'gauge' },
          { label: 'Alerts per shift', icon: 'bell' },
        ],
        row: { label: 'Connects with', items: [{ name: 'SAP B1' }, { name: 'Tango' }, { name: 'Odoo' }, { name: 'Protheus' }] },
      },
      layers: [
        { name: 'Site survey', text: 'One week at your plant to decide what to measure and where.' },
        { name: 'Installation', text: 'Sensors, terminals and the ERP connection, without stopping production.' },
        { name: 'Calibration', text: 'We tune it with your team until the number matches reality.' },
      ],
      outcomeLabel: 'Running',
      outcome: 'In three weeks, a full line measuring itself.',
    },
  ],
}
