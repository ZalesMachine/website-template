import type { GuaranteeBlock } from '@/config/blocks/guarantee'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'guarantee',
  name: { es: 'Garantía', en: 'Guarantee' },
  when: {
    es: 'Cerca del pricing, cuando hay una garantía que va en el contrato y el comprador ya se quemó con proveedores que prometieron de más.',
    en: 'Near pricing, when there is a guarantee written into the contract and buyers have been burned by vendors who overpromised.',
  },
  origin: 'ZalesMachine',
}

export const examples: I18n<GuaranteeBlock[]> = {
  es: [
    {
      type: 'guarantee',
      id: 'garantia',
      chip: 'Garantía · va en el contrato',
      heading: { before: 'Si no llegamos al objetivo, ', highlight: 'no te volvemos a cobrar hasta llegar.' },
      lede: 'Es la respuesta a la pregunta que más nos hacen las plantas que ya pagaron un software que nadie usó: cómo te compro sin que sea un acto de fe.',
      steps: [
        {
          title: 'Armamos el objetivo juntos',
          text: 'En la primera visita partimos de tu planta: cuántas líneas, qué se mide hoy y qué decisión querés tomar con el dato. De ahí sale qué tiene que estar funcionando y cuándo.',
        },
        {
          title: 'Lo firmamos',
          text: 'El objetivo y el plazo, que suele ser de tres meses, quedan escritos en el contrato. No en una propuesta ni en un mail.',
        },
      ],
      outcome: {
        title: 'Si no se llega',
        branches: [
          {
            text: 'Seguimos trabajando sin cobrarte hasta llegar. No hay factura nueva hasta que el reporte por turno esté funcionando como se firmó.',
          },
        ],
      },
      finePrint: 'Contamos líneas conectadas y reportes que tu equipo usa de verdad. No prometemos una baja de scrap, porque depende de lo que decidas hacer con el dato.',
      cta: { label: 'Armemos el objetivo', href: 'https://calendly.com/vertio/diagnostico', external: true },
      link: { label: 'O mirá cómo es la instalación', href: '/blog/instalacion-vertio' },
    },
    {
      type: 'guarantee',
      id: 'garantia-modalidades',
      chip: 'Garantía · va en el contrato',
      heading: { before: 'Si no llegamos al objetivo, ', highlight: 'el costo lo ponemos nosotros.' },
      steps: [
        { title: 'Armamos el objetivo juntos', text: 'Con los números de tu planta, no con los de otro cliente.' },
        { title: 'Lo firmamos', text: 'El objetivo y el plazo quedan en el contrato.' },
      ],
      outcome: {
        title: 'Si no se llega',
        branches: [
          { label: 'Lo operamos nosotros', text: 'Seguimos operando sin cobrarte hasta llegar.' },
          {
            label: 'Lo opera tu equipo',
            text: 'Acompañamos a tu equipo sin cargo, con visitas y revisión del reporte, hasta que llegue.',
          },
        ],
      },
    },
  ],
  en: [
    {
      type: 'guarantee',
      id: 'garantia',
      chip: 'Guarantee · it is in the contract',
      heading: { before: 'If we miss the goal, ', highlight: 'we do not bill you again until we hit it.' },
      lede: 'It is the answer to the question we hear most from plants that already paid for software nobody used: how do I buy this without a leap of faith.',
      steps: [
        {
          title: 'We set the goal together',
          text: 'On the first visit we start from your plant: how many lines, what gets measured today and which decision you want to make with the data. That sets what has to be running, and when.',
        },
        {
          title: 'We sign it',
          text: 'The goal and the term, usually three months, are written into the contract. Not in a proposal or an email.',
        },
      ],
      outcome: {
        title: 'If the goal is missed',
        branches: [
          {
            text: 'We keep working without billing you until we get there. There is no new invoice until the per-shift report runs as signed.',
          },
        ],
      },
      finePrint: 'We count connected lines and reports your team actually uses. We do not promise lower scrap, because that depends on what you decide to do with the data.',
      cta: { label: 'Let us set the goal', href: 'https://calendly.com/vertio/diagnostico', external: true },
      link: { label: 'Or see how the installation goes', href: '/blog/vertio-installation' },
    },
    {
      type: 'guarantee',
      id: 'garantia-modes',
      chip: 'Guarantee · it is in the contract',
      heading: { before: 'If we miss the goal, ', highlight: 'we carry the cost.' },
      steps: [
        { title: 'We set the goal together', text: 'With your plant numbers, not another client.' },
        { title: 'We sign it', text: 'The goal and the term go into the contract.' },
      ],
      outcome: {
        title: 'If the goal is missed',
        branches: [
          { label: 'We run it', text: 'We keep running it without billing you until we get there.' },
          {
            label: 'Your team runs it',
            text: 'We support your team at no cost, with visits and report reviews, until it gets there.',
          },
        ],
      },
    },
  ],
}
