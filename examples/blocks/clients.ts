import type { ClientsBlock } from '@/config/blocks/clients'
import type { I18n, Logo } from '@/config/types'

export const meta = {
  type: 'clients',
  name: { es: 'Muro de clientes', en: 'Client wall' },
  when: {
    es: 'Más abajo que los logos, después de explicar qué se vende: ahí un logo conocido responde "¿quién más confía en esto?".',
    en: 'Further down than the logos, after explaining what is sold: there a known logo answers "who else trusts this?".',
  },
  origin: 'Cliente',
}

const logos: Logo[] = [
  { src: '/images/logos/cliente-1.svg', name: 'Metalúrgica Sur' },
  { src: '/images/logos/cliente-2.svg', name: 'Plásticos Delta' },
  { src: '/images/logos/cliente-3.svg', name: 'Alimentos Norte' },
  { src: '/images/logos/cliente-4.svg', name: 'Textil Andina' },
  { name: 'Envases del Plata' },
  { name: 'Forja Cuyo' },
  { name: 'Lácteos Pampa' },
  { name: 'Autopartes Rosario' },
  { name: 'Vidrios Atacama' },
  { name: 'Papelera Litoral' },
  { name: 'Química Montevideo' },
  { name: 'Maderas Patagonia' },
]

export const examples: I18n<ClientsBlock[]> = {
  es: [
    {
      type: 'clients',
      id: 'clients',
      eyebrow: 'Clientes',
      heading: { before: 'Plantas que ', highlight: 'ya operan con Vertio' },
      lede: 'Metalúrgicas, alimenticias, plásticas y textiles, de 1 a 8 líneas.',
      logos,
      note: 'Y 28 plantas más en Argentina, Chile y Uruguay',
    },
  ],
  en: [
    {
      type: 'clients',
      id: 'clients',
      eyebrow: 'Clients',
      heading: { before: 'Plants ', highlight: 'already running on Vertio' },
      lede: 'Metalworking, food, plastics and textile plants, with 1 to 8 lines.',
      logos,
      note: 'And 28 more plants in Argentina, Chile and Uruguay',
    },
  ],
}
