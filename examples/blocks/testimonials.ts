import type { TestimonialsBlock } from '@/config/blocks/testimonials'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'testimonials',
  name: { es: 'Testimonios', en: 'Testimonials' },
  when: {
    es: 'Cuando al menos dos clientes ponen nombre, cargo y empresa. Mejor si la cita nombra algo que cambió.',
    en: 'When at least two clients put their name, role and company on it. Better if the quote names something that changed.',
  },
  origin: 'Cliente',
}

export const examples: I18n<TestimonialsBlock[]> = {
  es: [
    {
      type: 'testimonials',
      id: 'testimonials-metric',
      eyebrow: 'Clientes',
      heading: { before: 'Lo que dicen las plantas que ya ', highlight: 'operan con datos' },
      items: [
        {
          quote: 'Descubrimos que una línea entera trabajaba a pérdida los turnos noche. Lo veníamos haciendo desde hacía dos años.',
          name: 'Marcela Ríos',
          role: 'Directora de Operaciones',
          company: 'Metalúrgica Sur',
          metric: { value: '2 años', label: 'de pérdida que nadie veía' },
        },
        {
          quote: 'Antes discutíamos qué Excel tenía razón. Ahora discutimos qué hacer con el número, que es una reunión bastante más útil.',
          name: 'Diego Paz',
          role: 'Gerente de Planta',
          company: 'Plásticos Delta',
        },
        {
          quote: 'Bajamos el scrap 18% en el primer trimestre. No cambiamos ninguna máquina: cambiamos lo que mirábamos.',
          name: 'Laura Vega',
          role: 'Jefa de Producción',
          company: 'Alimentos Norte',
          metric: { value: '-18%', label: 'de scrap en un trimestre' },
        },
      ],
    },
    {
      type: 'testimonials',
      id: 'testimonials-two',
      eyebrow: 'Dos plantas, dos rubros',
      heading: { before: 'El mismo problema, ', highlight: 'en otra industria' },
      items: [
        {
          quote: 'El supervisor del turno tarde ahora llega sabiendo qué pasó a la mañana. Antes se enteraba por el pasillo.',
          name: 'Tomás Ibarra',
          role: 'Supervisor de Producción',
          company: 'Textil Andina',
          href: 'https://www.linkedin.com/in/ejemplo',
        },
        {
          quote: 'Pensábamos que el cuello de botella era la envasadora. Era el cambio de formato, y lo vimos la primera semana.',
          name: 'Carla Méndez',
          role: 'Jefa de Ingeniería',
          company: 'Envases del Plata',
        },
      ],
    },
  ],
  en: [
    {
      type: 'testimonials',
      id: 'testimonials-metric',
      eyebrow: 'Clients',
      heading: { before: 'What plants already ', highlight: 'running on data', after: ' say' },
      items: [
        {
          quote: 'We found out an entire line was running at a loss on night shifts. We had been doing it for two years.',
          name: 'Marcela Ríos',
          role: 'Operations Director',
          company: 'Metalúrgica Sur',
          metric: { value: '2 years', label: 'of losses nobody saw' },
        },
        {
          quote: 'We used to argue about which spreadsheet was right. Now we argue about what to do with the number, which is a far more useful meeting.',
          name: 'Diego Paz',
          role: 'Plant Manager',
          company: 'Plásticos Delta',
        },
        {
          quote: 'We cut scrap 18% in the first quarter. We changed no machines: we changed what we were looking at.',
          name: 'Laura Vega',
          role: 'Head of Production',
          company: 'Alimentos Norte',
          metric: { value: '-18%', label: 'scrap in one quarter' },
        },
      ],
    },
    {
      type: 'testimonials',
      id: 'testimonials-two',
      eyebrow: 'Two plants, two industries',
      heading: { before: 'Same problem, ', highlight: 'different industry' },
      items: [
        {
          quote: 'The afternoon shift supervisor now arrives knowing what happened in the morning. Before, he heard it in the hallway.',
          name: 'Tomás Ibarra',
          role: 'Production Supervisor',
          company: 'Textil Andina',
          href: 'https://www.linkedin.com/in/ejemplo',
        },
        {
          quote: 'We thought the bottleneck was the filling machine. It was the format changeover, and we saw it in the first week.',
          name: 'Carla Méndez',
          role: 'Head of Engineering',
          company: 'Envases del Plata',
        },
      ],
    },
  ],
}
