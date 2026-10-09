import type { DifferentialsBlock } from '@/config/blocks/differentials'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'differentials',
  name: { es: 'Diferenciales', en: 'Differentials' },
  when: {
    es: 'Después del problema, para contestar "¿y por qué vos?" con decisiones que un competidor no copia en una semana.',
    en: 'After the problem, to answer "why you?" with decisions a competitor cannot copy in a week.',
  },
  origin: 'Cliente',
}

export const examples: I18n<DifferentialsBlock[]> = {
  es: [
    {
      type: 'differentials',
      id: 'differentials-grid',
      eyebrow: 'Por qué nosotros',
      heading: { before: 'Los diferenciales detrás de ', highlight: 'cómo trabajamos' },
      items: [
        {
          title: 'No reemplazamos tu ERP',
          text: 'Nos conectamos al que ya tenés. Nadie cambia de sistema y el proyecto no se cae por resistencia interna.',
          accent: 'primary',
        },
        {
          title: 'Instalamos y operamos',
          text: 'No entregamos un tablero y nos vamos. Lo operamos con vos hasta que tu equipo lo usa solo, y eso lo medimos.',
          accent: 'secondary',
          metric: '3 semanas',
        },
        {
          title: 'Hardware incluido',
          text: 'Los sensores y las terminales de planta van en el abono. Cero inversión inicial en equipos.',
          accent: 'tertiary',
        },
        {
          title: 'Un dato, una fuente',
          text: 'Cuando hay una discusión sobre un número, hay un solo lugar donde mirarlo. Se terminan las reuniones para decidir qué Excel tiene razón.',
          accent: 'primary',
        },
      ],
    },
    {
      type: 'differentials',
      id: 'differentials-carousel',
      variant: 'carousel3d',
      eyebrow: 'Por qué nosotros',
      heading: { before: 'Lo que una planta ', highlight: 'no consigue en otro lado' },
      lede: 'Cuatro decisiones de cómo trabajamos, no cuatro adjetivos.',
      items: [
        {
          title: 'No reemplazamos tu ERP',
          text: 'Nos conectamos al que ya tenés. Nadie cambia de sistema y el proyecto no se cae por resistencia interna.',
          icon: 'plug',
        },
        {
          title: 'Instalamos y operamos',
          text: 'Lo operamos con vos hasta que tu equipo lo usa solo, y eso lo medimos.',
          icon: 'wrench',
          metric: '3 semanas',
        },
        {
          title: 'Hardware incluido',
          text: 'Sensores y terminales van en el abono. Cero inversión inicial en equipos.',
          icon: 'cpu',
          metric: 'USD 0 inicial',
        },
        {
          title: 'Un dato, una fuente',
          text: 'Cuando hay una discusión sobre un número, hay un solo lugar donde mirarlo.',
          icon: 'database',
        },
      ],
    },
  ],
  en: [
    {
      type: 'differentials',
      id: 'differentials-grid',
      eyebrow: 'Why us',
      heading: { before: 'The differences behind ', highlight: 'how we work' },
      items: [
        {
          title: 'We do not replace your ERP',
          text: 'We connect to the one you already have. Nobody switches systems, and the project does not die from internal pushback.',
          accent: 'primary',
        },
        {
          title: 'We install and we operate',
          text: 'We do not hand over a dashboard and leave. We run it with you until your team uses it alone, and we measure that.',
          accent: 'secondary',
          metric: '3 weeks',
        },
        {
          title: 'Hardware included',
          text: 'Sensors and floor terminals are part of the subscription. Zero upfront equipment cost.',
          accent: 'tertiary',
        },
        {
          title: 'One number, one source',
          text: 'When there is an argument about a number, there is one place to look. No more meetings to decide which spreadsheet is right.',
          accent: 'primary',
        },
      ],
    },
    {
      type: 'differentials',
      id: 'differentials-carousel',
      variant: 'carousel3d',
      eyebrow: 'Why us',
      heading: { before: 'What a plant ', highlight: 'cannot get anywhere else' },
      lede: 'Four decisions about how we work, not four adjectives.',
      items: [
        {
          title: 'We do not replace your ERP',
          text: 'We connect to the one you already have. Nobody switches systems, and the project does not die from internal pushback.',
          icon: 'plug',
        },
        {
          title: 'We install and we operate',
          text: 'We run it with you until your team uses it alone, and we measure that.',
          icon: 'wrench',
          metric: '3 weeks',
        },
        {
          title: 'Hardware included',
          text: 'Sensors and terminals are part of the subscription. Zero upfront equipment cost.',
          icon: 'cpu',
          metric: 'USD 0 upfront',
        },
        {
          title: 'One number, one source',
          text: 'When there is an argument about a number, there is one place to look.',
          icon: 'database',
        },
      ],
    },
  ],
}
