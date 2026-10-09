import type { CaseItem, CasesBlock } from '@/config/blocks/cases'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'cases',
  name: { es: 'Casos', en: 'Case studies' },
  when: {
    es: 'Cuando hay casos con un número que cambió. Un testimonio dice que gusta; un caso dice qué cambió.',
    en: 'When there are cases with a number that changed. A testimonial says people like it; a case says what changed.',
  },
  origin: 'Cliente',
}

const gridEs: CaseItem[] = [
  {
    outcome: '7 veces menos',
    title: 'tiempo para cerrar el costo del mes',
    text: 'El cierre pasó de diez días de planillas a un tablero que se actualiza solo. El costo por pieza se conoce el día 1.',
    company: 'Metalúrgica Sur',
    accent: 'primary',
  },
  {
    outcome: '-18%',
    title: 'scrap en el primer trimestre',
    text: 'Medir el desperdicio por turno mostró que dos tercios salían del mismo cambio de formato.',
    company: 'Alimentos Norte',
    accent: 'secondary',
  },
  {
    outcome: '4 h',
    title: 'de parada por semana recuperadas',
    text: 'Las paradas sin explicar ahora tienen causa cargada en el piso. La más repetida se resolvió con un repuesto de USD 40.',
    company: 'Plásticos Delta',
    accent: 'tertiary',
  },
]

const gridEn: CaseItem[] = [
  {
    outcome: '7x less',
    title: 'time to close the monthly cost',
    text: 'Closing went from ten days of spreadsheets to a dashboard that updates itself. Cost per part is known on day 1.',
    company: 'Metalúrgica Sur',
    accent: 'primary',
  },
  {
    outcome: '-18%',
    title: 'scrap in the first quarter',
    text: 'Measuring waste per shift showed that two thirds came from the same format changeover.',
    company: 'Alimentos Norte',
    accent: 'secondary',
  },
  {
    outcome: '4 h',
    title: 'of downtime recovered per week',
    text: 'Unexplained stops now have a cause logged on the floor. The most frequent one was fixed with a USD 40 spare part.',
    company: 'Plásticos Delta',
    accent: 'tertiary',
  },
]

const carouselEs: CaseItem[] = [
  {
    ...gridEs[0],
    logo: { src: '/images/logos/cliente-1.svg', name: 'Metalúrgica Sur' },
    tag: 'Metalúrgica',
    kpis: [
      { value: '1 día', label: 'para tener el costo real' },
      { value: '6', label: 'máquinas conectadas' },
    ],
    person: { name: 'Marcela Ríos', role: 'Directora de Operaciones' },
    href: '/casos/metalurgica-sur',
  },
  {
    ...gridEs[1],
    logo: { src: '/images/logos/cliente-3.svg', name: 'Alimentos Norte' },
    tag: 'Alimentos',
    kpis: [{ value: '3', label: 'líneas medidas por turno' }],
    person: { name: 'Laura Vega', role: 'Jefa de Producción' },
    href: '/casos/alimentos-norte',
  },
  {
    ...gridEs[2],
    logo: { src: '/images/logos/cliente-2.svg', name: 'Plásticos Delta' },
    tag: 'Plásticos',
    person: { name: 'Diego Paz', role: 'Gerente de Planta' },
    href: '/casos/plasticos-delta',
  },
  {
    outcome: '2 turnos',
    title: 'comparados con el mismo número',
    text: 'Mañana y tarde discutían con planillas distintas. Ahora miran un solo tablero y la diferencia es de método, no de dato.',
    logo: { src: '/images/logos/cliente-4.svg', name: 'Textil Andina' },
    tag: 'Textil',
    accent: 'primary',
    person: { name: 'Tomás Ibarra', role: 'Supervisor de Producción' },
    href: '/casos/textil-andina',
  },
]

const carouselEn: CaseItem[] = [
  {
    ...gridEn[0],
    logo: { src: '/images/logos/cliente-1.svg', name: 'Metalúrgica Sur' },
    tag: 'Metalworking',
    kpis: [
      { value: '1 day', label: 'to know the real cost' },
      { value: '6', label: 'machines connected' },
    ],
    person: { name: 'Marcela Ríos', role: 'Operations Director' },
    href: '/en/cases/metalurgica-sur',
  },
  {
    ...gridEn[1],
    logo: { src: '/images/logos/cliente-3.svg', name: 'Alimentos Norte' },
    tag: 'Food',
    kpis: [{ value: '3', label: 'lines measured per shift' }],
    person: { name: 'Laura Vega', role: 'Head of Production' },
    href: '/en/cases/alimentos-norte',
  },
  {
    ...gridEn[2],
    logo: { src: '/images/logos/cliente-2.svg', name: 'Plásticos Delta' },
    tag: 'Plastics',
    person: { name: 'Diego Paz', role: 'Plant Manager' },
    href: '/en/cases/plasticos-delta',
  },
  {
    outcome: '2 shifts',
    title: 'compared on the same number',
    text: 'Morning and afternoon argued with different spreadsheets. Now they look at one dashboard and the gap is about method, not data.',
    logo: { src: '/images/logos/cliente-4.svg', name: 'Textil Andina' },
    tag: 'Textile',
    accent: 'primary',
    person: { name: 'Tomás Ibarra', role: 'Production Supervisor' },
    href: '/en/cases/textil-andina',
  },
]

export const examples: I18n<CasesBlock[]> = {
  es: [
    {
      type: 'cases',
      id: 'cases-grid',
      variant: 'grid',
      eyebrow: 'Casos',
      heading: { before: 'Lo que cambió en las plantas que ', highlight: 'ya miden' },
      items: gridEs,
    },
    {
      type: 'cases',
      id: 'cases-carousel',
      variant: 'carousel',
      eyebrow: 'Casos',
      heading: { before: '+40 plantas ', highlight: 'operando con datos' },
      lede: 'Cada caso con el número que cambió y la persona que lo cuenta.',
      items: carouselEs,
      caseLabel: 'Ver el caso',
      allCases: { label: 'Ver todos los casos', href: '/casos' },
    },
  ],
  en: [
    {
      type: 'cases',
      id: 'cases-grid',
      variant: 'grid',
      eyebrow: 'Cases',
      heading: { before: 'What changed in plants that ', highlight: 'already measure' },
      items: gridEn,
    },
    {
      type: 'cases',
      id: 'cases-carousel',
      variant: 'carousel',
      eyebrow: 'Cases',
      heading: { before: '+40 plants ', highlight: 'running on data' },
      lede: 'Every case with the number that changed and the person who tells it.',
      items: carouselEn,
      caseLabel: 'Read the case',
      allCases: { label: 'See all cases', href: '/en/cases' },
    },
  ],
}
