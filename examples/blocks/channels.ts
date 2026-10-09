import type { ChannelsBlock } from '@/config/blocks/channels'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'channels',
  name: { es: 'Canales y próximos pasos', en: 'Channels and next steps' },
  when: {
    es: 'En una página a la que se llega con un problema (soporte, reclamos): los canales arriba y grandes, y después qué pasa.',
    en: 'On a page people reach with a problem (support, claims): channels first and large, then what happens next.',
  },
  origin: 'Cliente',
}

export const examples: I18n<ChannelsBlock[]> = {
  es: [
    {
      type: 'channels',
      id: 'channels',
      eyebrow: 'Soporte de planta',
      heading: { before: '¿Algo dejó de medir? ', highlight: 'Avisanos acá' },
      lede: 'Si una máquina dejó de reportar o un tablero muestra algo raro, estos son los caminos más rápidos.',
      channels: [
        {
          label: 'Reportar una falla',
          value: 'Completar el formulario',
          note: 'Deja registro y asigna un técnico. Es la vía más rápida.',
          href: 'https://vertio.example/soporte',
          icon: 'clipboard',
          accent: 'primary',
          featured: true,
        },
        {
          label: 'Guardia 24 h',
          value: '+54 11 5263-4499',
          note: 'Solo para una línea parada.',
          href: 'tel:+541152634499',
          icon: 'phone',
          accent: 'secondary',
          featured: true,
        },
        { label: 'WhatsApp', value: '+54 9 11 5263-4410', href: 'https://wa.me/5491152634410', icon: 'chat', accent: 'tertiary' },
        { label: 'Email', value: 'soporte@vertio.example', href: 'mailto:soporte@vertio.example', icon: 'mail', accent: 'tertiary' },
      ],
      compactLabel: 'O escribinos directo',
      stepsLabel: 'Qué pasa después del reporte',
      steps: [
        { title: 'Lo recibimos', text: 'Te llega un número de caso por mail en el momento.', icon: 'inbox' },
        { title: 'Lo diagnosticamos', text: 'Un técnico revisa los datos de la máquina en menos de 2 horas hábiles.', icon: 'search' },
        { title: 'Lo resolvemos', text: 'Remoto si se puede; si no, el técnico va a planta en 24 horas.', icon: 'wrench' },
        { title: 'Te contamos la causa', text: 'Cerramos el caso con qué pasó y qué cambiamos para que no se repita.', icon: 'file-check' },
      ],
      note: 'Horario de soporte: lunes a sábado de 6 a 22. La guardia atiende las 24 horas.',
    },
  ],
  en: [
    {
      type: 'channels',
      id: 'channels',
      eyebrow: 'Plant support',
      heading: { before: 'Something stopped measuring? ', highlight: 'Tell us here' },
      lede: 'If a machine stopped reporting or a dashboard shows something odd, these are the fastest routes.',
      channels: [
        {
          label: 'Report an issue',
          value: 'Fill in the form',
          note: 'It leaves a record and assigns a technician. It is the fastest route.',
          href: 'https://vertio.example/support',
          icon: 'clipboard',
          accent: 'primary',
          featured: true,
        },
        {
          label: '24 h on-call',
          value: '+54 11 5263-4499',
          note: 'Only for a stopped line.',
          href: 'tel:+541152634499',
          icon: 'phone',
          accent: 'secondary',
          featured: true,
        },
        { label: 'WhatsApp', value: '+54 9 11 5263-4410', href: 'https://wa.me/5491152634410', icon: 'chat', accent: 'tertiary' },
        { label: 'Email', value: 'support@vertio.example', href: 'mailto:support@vertio.example', icon: 'mail', accent: 'tertiary' },
      ],
      compactLabel: 'Or write to us directly',
      stepsLabel: 'What happens after the report',
      steps: [
        { title: 'We receive it', text: 'You get a case number by email right away.', icon: 'inbox' },
        { title: 'We diagnose it', text: 'A technician reviews the machine data within 2 business hours.', icon: 'search' },
        { title: 'We fix it', text: 'Remotely if possible; if not, the technician is on site within 24 hours.', icon: 'wrench' },
        { title: 'We tell you the cause', text: 'We close the case with what happened and what we changed so it does not repeat.', icon: 'file-check' },
      ],
      note: 'Support hours: Monday to Saturday, 6 am to 10 pm. On-call answers 24 hours.',
    },
  ],
}
