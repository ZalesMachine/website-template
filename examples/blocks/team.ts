import type { TeamBlock, TeamMember } from '@/config/blocks/team'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'team',
  name: { es: 'Equipo', en: 'Team' },
  when: {
    es: 'Cuando la compra es de confianza: ver la cara y el cargo de quien te atiende vale más que tres párrafos de trayectoria.',
    en: 'When the purchase is about trust: seeing the face and role of who will serve you is worth more than three paragraphs of track record.',
  },
  origin: 'Cliente',
}

const members = (lang: 'es' | 'en'): TeamMember[] => {
  const r = (es: string, en: string) => (lang === 'es' ? es : en)
  return [
    { name: 'Julián Ortega', role: r('Fundador y responsable de implementaciones', 'Founder, head of implementations'), linkedin: 'https://www.linkedin.com/in/ejemplo' },
    { name: 'Sofía Lanzani', role: r('Responsable de integraciones con ERP', 'Head of ERP integrations'), linkedin: 'https://www.linkedin.com/in/ejemplo' },
    { name: 'Martín Aguirre', role: r('Instalación de sensores y terminales', 'Sensor and terminal installation') },
    { name: 'Valentina Cruz', role: r('Análisis de producción y costos', 'Production and cost analysis'), linkedin: 'https://www.linkedin.com/in/ejemplo' },
    { name: 'Nicolás Ferreyra', role: r('Soporte en horario de planta', 'Support during plant hours') },
    { name: 'Paula Sosa', role: r('Capacitación de turnos', 'Shift training') },
  ]
}

export const examples: I18n<TeamBlock[]> = {
  es: [
    {
      type: 'team',
      id: 'team',
      eyebrow: 'Equipo',
      heading: { before: 'Las personas que ', highlight: 'van a tu planta' },
      lede: 'No hay un equipo de ventas y otro de implementación: el que te releva es el que instala.',
      members: members('es'),
      initialVisible: 4,
      profileLabel: 'LinkedIn',
    },
  ],
  en: [
    {
      type: 'team',
      id: 'team',
      eyebrow: 'Team',
      heading: { before: 'The people who ', highlight: 'come to your plant' },
      lede: 'There is no separate sales team and implementation team: whoever assesses your plant is who installs.',
      members: members('en'),
      initialVisible: 4,
      profileLabel: 'LinkedIn',
    },
  ],
}
