import type { ContactBlock } from '@/config/blocks/contact'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'contact',
  name: { es: 'Contacto', en: 'Contact' },
  when: {
    es: 'En la página de contacto o al cierre de una página institucional: canales directos, sin formulario que no envía a ningún lado.',
    en: 'On the contact page or closing an institutional page: direct channels, no form that sends nowhere.',
  },
  origin: 'Cliente',
}

export const examples: I18n<ContactBlock[]> = {
  es: [
    {
      type: 'contact',
      id: 'contact',
      eyebrow: 'Contacto',
      heading: { before: 'Hablá con ', highlight: 'quien va a instalar' },
      lede: 'Respondemos en menos de 24 horas hábiles. Si preferís, agendá directo el diagnóstico.',
      address: { label: 'Oficina', lines: ['Av. Córdoba 1240, piso 6', 'Buenos Aires, Argentina'] },
      phone: { label: 'Teléfono', value: '+54 11 5263-4410' },
      whatsapp: { label: 'WhatsApp', value: '+54 9 11 5263-4410', message: 'Hola, quiero saber si Vertio sirve para mi planta.' },
      // Sin `value`: sale de site.contact.email.
      email: { label: 'Email' },
      cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
    },
  ],
  en: [
    {
      type: 'contact',
      id: 'contact',
      eyebrow: 'Contact',
      heading: { before: 'Talk to ', highlight: 'who will install it' },
      lede: 'We reply within 24 business hours. If you prefer, book the diagnosis directly.',
      address: { label: 'Office', lines: ['Av. Córdoba 1240, 6th floor', 'Buenos Aires, Argentina'] },
      phone: { label: 'Phone', value: '+54 11 5263-4410' },
      whatsapp: { label: 'WhatsApp', value: '+54 9 11 5263-4410', message: 'Hi, I would like to know if Vertio fits my plant.' },
      email: { label: 'Email' },
      cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
    },
  ],
}
