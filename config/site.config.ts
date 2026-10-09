// config/site.config.ts
// ═══════════════════════════════════════════════════════════════════════════
// EL ÚNICO ARCHIVO QUE HAY QUE EDITAR PARA UN CLIENTE NUEVO.
// ═══════════════════════════════════════════════════════════════════════════
//
// El contenido de acá abajo es un EJEMPLO FICTICIO: una empresa inventada que
// implementa software de gestión en pymes industriales. Está a propósito lejos
// del rubro para el que se construyó el template original, para que se vea que
// la estructura no depende del negocio.
//
// Sirve de referencia del TIPO de mensaje que funciona en cada sección. Antes de
// reemplazarlo, leé .claude/skills/landing-copy: la estructura sola no convierte,
// lo que convierte es qué se dice en cada lugar.
//
// Reglas que valen para cualquier cliente:
//  1. Números concretos y verificables. "Aumentamos tus ventas" no dice nada;
//     "de 2 a 4,75 reuniones por vendedor" sí. Si el cliente no tiene números,
//     conseguilos antes de escribir el sitio.
//  2. Los dolores en las palabras del cliente final, sacados de calls o mails
//     reales. No los invente el que escribe.
//  3. Nada de rellenar secciones por completar la grilla. Una sección sin nada
//     que decir se saca de `sections` y listo.

import type { SiteConfig } from './types'

export const site: SiteConfig = {
  // El primero se sirve en la raíz; el resto bajo /<idioma>. Para un sitio de
  // un solo idioma: ['es'].
  locales: ['es', 'en'],

  brand: {
    name: 'Vertio',
    domain: 'www.vertio.example',
    logo: '/images/logo.svg',
    description: {
      es: 'Instalamos y operamos la capa de datos de producción para pymes industriales.',
      en: 'We install and run the production data layer for industrial SMEs.',
    },
    social: {
      linkedin: 'https://www.linkedin.com/company/vertio',
    },
  },

  // Qué es, qué entrega, para quién y dónde. Una frase. Ver skill seo-aeo.
  identity: {
    es: 'Vertio instala y opera la capa de datos de producción de pymes industriales de Argentina, Chile y Uruguay: números reales por turno, por máquina y por operario, sin cambiar el ERP.',
    en: 'Vertio installs and runs the production data layer for industrial SMEs in Argentina, Chile and Uruguay: real numbers per shift, per machine and per operator, without changing the ERP.',
  },

  contact: {
    email: 'hola@vertio.example',
    booking: 'https://calendly.com/vertio/diagnostico',
    areaServed: ['AR', 'CL', 'UY'],
  },

  seo: {
    schemaType: 'Organization',
  },

  pages: {
    home: {
      path: { es: '', en: '' },
      seo: {
        es: {
          title: 'Vertio · Datos de producción para pymes industriales',
          description: 'Sabé qué produjo tu planta por turno, por máquina y por operario. Operativo en 3 semanas, sin reemplazar tu ERP.',
        },
        en: {
          title: 'Vertio · Production data for industrial SMEs',
          description: 'Know what your plant produced per shift, per machine and per operator. Running in 3 weeks, without replacing your ERP.',
        },
      },
      blocks: {
        es: [
        {
          type: "hero",
          eyebrow: "Datos de producción",
          heading: {
            before: "Tu planta genera datos todos los días. ",
            highlight: "Nadie los está mirando",
            after: "."
          },
          sub: "Instalamos la capa de datos que te dice qué produjo cada turno, cada máquina y cada operario. Sin reemplazar tu ERP y sin sumar gente a administración.",
          cta: {
            label: "Pedir diagnóstico",
            href: "https://calendly.com/vertio/diagnostico",
            external: true
          },
          proof: [
            {
              value: "+40",
              label: "plantas industriales"
            },
            {
              value: "3 semanas",
              label: "para estar operativo"
            }
          ]
        },
        {
          type: "logos",
          heading: "Plantas que ya operan con Vertio",
          stat: "+40 plantas industriales",
          logos: [
            {
              src: "/images/logos/cliente-1.svg",
              name: "Metalúrgica Sur"
            },
            {
              src: "/images/logos/cliente-2.svg",
              name: "Plásticos Delta"
            },
            {
              src: "/images/logos/cliente-3.svg",
              name: "Alimentos Norte"
            },
            {
              src: "/images/logos/cliente-4.svg",
              name: "Textil Andina"
            }
          ]
        },
        {
          type: "problem",
          eyebrow: "El problema",
          heading: {
            before: "Esto es lo que vimos en las ",
            highlight: "pymes industriales",
            after: " que ayudamos:"
          },
          items: [
            {
              label: "Cierre a ciegas",
              text: "El costo real por unidad se sabe a fin de mes, cuando ya no se puede corregir nada."
            },
            {
              label: "Planillas paralelas",
              text: "Cada supervisor lleva su propio Excel, y ninguno coincide con el del otro."
            },
            {
              label: "Paradas sin explicar",
              text: "La máquina paró cuatro horas y nadie puede decir por qué con certeza."
            },
            {
              label: "Scrap invisible",
              text: "El desperdicio se estima, no se mide, así que nunca aparece en el costo."
            },
            {
              label: "El ERP no ayuda",
              text: "Cargó bien la factura, pero del piso de planta no sabe nada."
            },
            {
              label: "Todo depende de una persona",
              text: "El que entiende los números se va de vacaciones y la operación queda ciega."
            }
          ]
        },
        {
          type: "differentials",
          eyebrow: "Por qué nosotros",
          heading: {
            before: "Los diferenciales detrás de ",
            highlight: "cómo trabajamos"
          },
          items: [
            {
              title: "No reemplazamos tu ERP",
              text: "Nos conectamos al que ya tenés. Nadie cambia de sistema, nadie aprende de cero, y el proyecto no se cae por resistencia interna.",
              accent: "primary"
            },
            {
              title: "Instalamos y operamos",
              text: "No entregamos un tablero y nos vamos. Lo operamos con vos hasta que tu equipo lo usa solo, y eso lo medimos.",
              accent: "secondary",
              metric: "3 semanas"
            },
            {
              title: "Hardware incluido",
              text: "Los sensores y las terminales de planta van en el abono. Cero inversión inicial en equipos.",
              accent: "tertiary"
            },
            {
              title: "Un dato, una fuente",
              text: "Cuando hay una discusión sobre un número, hay un solo lugar donde mirarlo. Se terminan las reuniones para decidir cuál Excel tiene razón.",
              accent: "primary"
            }
          ]
        },
        {
          type: "solution",
          eyebrow: "Cómo funciona",
          heading: {
            before: "Tres capas que ",
            highlight: "se potencian entre sí"
          },
          lede: "Cada una sirve sola. Juntas es cuando la planta empieza a tomar decisiones con números en vez de con intuición.",
          layers: [
            {
              name: "Captura",
              text: "Sensores en las máquinas y terminales en el piso. El dato se registra donde pasa, no se transcribe después.",
              accent: "primary"
            },
            {
              name: "Consolidación",
              text: "Todo converge en una sola base conectada a tu ERP. Una fuente, sin planillas paralelas.",
              accent: "secondary"
            },
            {
              name: "Decisión",
              text: "Tableros por turno, máquina y operario, con alertas cuando algo se sale de rango. Llega antes de que el mes cierre.",
              accent: "tertiary"
            }
          ],
          outcome: "Costo real por unidad, todos los días, sin sumar gente a administración"
        },
        {
          type: "services",
          eyebrow: "Servicios",
          heading: {
            before: "Lo que ",
            highlight: "hacemos"
          },
          items: [
            {
              title: "Implementación",
              text: "Relevamiento de planta, instalación de sensores y terminales, y conexión con tu ERP.",
              bullets: [
                "Relevamiento sin costo",
                "Hardware incluido",
                "Operativo en 3 semanas"
              ],
              accent: "primary"
            },
            {
              title: "Operación mensual",
              text: "Mantenemos el sistema, ajustamos los tableros y capacitamos a los turnos nuevos.",
              bullets: [
                "Soporte en horario de planta",
                "Ajustes ilimitados",
                "Sin contrato mínimo"
              ],
              accent: "secondary"
            },
            {
              title: "Análisis a demanda",
              text: "Cuando aparece una pregunta que los tableros no responden, la respondemos nosotros.",
              bullets: [
                "Informes puntuales",
                "Análisis de rentabilidad por línea"
              ],
              accent: "tertiary"
            }
          ]
        },
        {
          type: "pricing",
          eyebrow: "Precios",
          heading: {
            before: "Simple y ",
            highlight: "sin sorpresas"
          },
          validity: "Precios vigentes a enero 2026",
          plans: [
            {
              name: "Una línea",
              price: "USD 890",
              unit: "por mes",
              text: "Para arrancar por la línea más crítica y ver los números antes de escalar.",
              features: [
                "Hasta 6 máquinas",
                "Hardware y sensores incluidos",
                "Tableros por turno y por operario",
                "Conexión con tu ERP",
                "Soporte en horario de planta"
              ],
              cta: {
                label: "Pedir diagnóstico",
                href: "https://calendly.com/vertio/diagnostico",
                external: true
              },
              note: "Relevamiento inicial sin costo"
            },
            {
              name: "Planta completa",
              price: "USD 2.400",
              unit: "por mes",
              text: "Todas las líneas conectadas, con la comparación entre ellas que es donde aparece la plata.",
              features: [
                "Máquinas ilimitadas",
                "Hardware y sensores incluidos",
                "Todo lo del plan anterior",
                "Comparación entre líneas y turnos",
                "Análisis de rentabilidad por producto",
                "Alertas configurables"
              ],
              cta: {
                label: "Pedir diagnóstico",
                href: "https://calendly.com/vertio/diagnostico",
                external: true
              },
              featured: true,
              note: "Sin contrato mínimo"
            }
          ]
        },
        {
          type: "testimonials",
          eyebrow: "Casos",
          heading: {
            before: "Lo que dicen las plantas que ya ",
            highlight: "operan con datos"
          },
          items: [
            {
              quote: "Descubrimos que una línea entera trabajaba a pérdida los turnos noche. Lo veníamos haciendo desde hacía dos años.",
              name: "Marcela Ríos",
              role: "Directora de Operaciones",
              company: "Metalúrgica Sur"
            },
            {
              quote: "Antes discutíamos qué Excel tenía razón. Ahora discutimos qué hacer con el número, que es una reunión bastante más útil.",
              name: "Diego Paz",
              role: "Gerente de Planta",
              company: "Plásticos Delta"
            },
            {
              quote: "Bajamos el scrap 18% en el primer trimestre. No cambiamos ninguna máquina: cambiamos lo que mirábamos.",
              name: "Laura Vega",
              role: "Jefa de Producción",
              company: "Alimentos Norte"
            }
          ]
        },
        {
          type: "faq",
          eyebrow: "Preguntas",
          heading: {
            before: "Lo que nos preguntan ",
            highlight: "antes de empezar"
          },
          items: [
            {
              q: "¿Tengo que cambiar mi ERP?",
              a: "No. Nos conectamos al que ya usás. Si tu ERP no tiene API, leemos su base de datos directo. Cambiar de ERP es un proyecto de un año y no hace falta para esto."
            },
            {
              q: "¿Cuánto tarda en estar operativo?",
              a: "Tres semanas desde la firma para una línea: una de relevamiento, una de instalación y una de calibración con tu equipo. La planta completa depende de cuántas líneas tenga."
            },
            {
              q: "¿Qué pasa si mi equipo no lo usa?",
              a: "Es el riesgo real de estos proyectos y por eso operamos nosotros los primeros meses. Si a los 90 días tu equipo no lo está usando, no cumplimos y podés dar de baja sin penalidad."
            },
            {
              q: "¿Tengo que comprar el hardware?",
              a: "No. Los sensores y las terminales están incluidos en el abono. Si das de baja, los retiramos."
            },
            {
              q: "¿Funciona con máquinas viejas?",
              a: "En general sí. Una máquina sin electrónica igual se puede instrumentar con sensores externos. En el relevamiento te decimos exactamente qué se puede medir y qué no, antes de que firmes."
            },
            {
              q: "¿Hay contrato mínimo?",
              a: "No. Es mes a mes con 30 días de aviso. Preferimos que te quedes porque funciona y no porque firmaste."
            }
          ]
        },
        {
          type: "finalCta",
          heading: {
            before: "Empecemos por ",
            highlight: "una línea"
          },
          sub: "El relevamiento no tiene costo y te dice exactamente qué se puede medir en tu planta antes de que decidas nada.",
          cta: {
            label: "Pedir diagnóstico",
            href: "https://calendly.com/vertio/diagnostico",
            external: true
          },
          note: "Respondemos en menos de 24 horas hábiles",
          id: "contacto"
        }
      ],
        en: [
        {
          type: "hero",
          eyebrow: "Production data",
          heading: {
            before: "Your plant generates data every day. ",
            highlight: "Nobody is looking at it",
            after: "."
          },
          sub: "We install the data layer that tells you what each shift, each machine and each operator produced. Without replacing your ERP and without adding admin headcount.",
          cta: {
            label: "Book a diagnosis",
            href: "https://calendly.com/vertio/diagnostico",
            external: true
          },
          proof: [
            {
              value: "+40",
              label: "industrial plants"
            },
            {
              value: "3 weeks",
              label: "to go live"
            }
          ]
        },
        {
          type: "logos",
          heading: "Plants already running on Vertio",
          stat: "+40 industrial plants",
          logos: [
            {
              src: "/images/logos/cliente-1.svg",
              name: "Metalúrgica Sur"
            },
            {
              src: "/images/logos/cliente-2.svg",
              name: "Plásticos Delta"
            },
            {
              src: "/images/logos/cliente-3.svg",
              name: "Alimentos Norte"
            },
            {
              src: "/images/logos/cliente-4.svg",
              name: "Textil Andina"
            }
          ]
        },
        {
          type: "problem",
          eyebrow: "The problem",
          heading: {
            before: "What we found in the ",
            highlight: "industrial SMEs",
            after: " we work with:"
          },
          items: [
            {
              label: "Blind close",
              text: "You learn the real cost per unit at month end, when nothing can be corrected anymore."
            },
            {
              label: "Parallel spreadsheets",
              text: "Every supervisor keeps their own Excel, and none of them match."
            },
            {
              label: "Unexplained downtime",
              text: "The machine stopped for four hours and nobody can say why with any certainty."
            },
            {
              label: "Invisible scrap",
              text: "Waste is estimated, not measured, so it never shows up in the cost."
            },
            {
              label: "The ERP does not help",
              text: "It handles invoices fine, but it knows nothing about the shop floor."
            },
            {
              label: "One person holds it all",
              text: "The one who understands the numbers takes a week off and the operation goes blind."
            }
          ]
        },
        {
          type: "differentials",
          eyebrow: "Why us",
          heading: {
            before: "What actually makes ",
            highlight: "our approach different"
          },
          items: [
            {
              title: "We do not replace your ERP",
              text: "We connect to the one you already have. Nobody switches systems, nobody learns from scratch, and the project does not die from internal resistance.",
              accent: "primary"
            },
            {
              title: "We install and we operate",
              text: "We do not hand over a dashboard and leave. We run it with you until your team uses it on their own, and we measure that.",
              accent: "secondary",
              metric: "3 weeks"
            },
            {
              title: "Hardware included",
              text: "Sensors and shop floor terminals are part of the monthly fee. Zero upfront equipment spend.",
              accent: "tertiary"
            },
            {
              title: "One number, one source",
              text: "When a number is disputed, there is exactly one place to check it. No more meetings to decide which spreadsheet is right.",
              accent: "primary"
            }
          ]
        },
        {
          type: "solution",
          eyebrow: "How it works",
          heading: {
            before: "Three layers that ",
            highlight: "compound"
          },
          lede: "Each one works on its own. Together is when the plant starts deciding with numbers instead of instinct.",
          layers: [
            {
              name: "Capture",
              text: "Sensors on the machines and terminals on the floor. Data is recorded where it happens, not transcribed later.",
              accent: "primary"
            },
            {
              name: "Consolidation",
              text: "Everything lands in one base connected to your ERP. One source, no parallel spreadsheets.",
              accent: "secondary"
            },
            {
              name: "Decision",
              text: "Dashboards by shift, machine and operator, with alerts when something drifts out of range. It arrives before month end.",
              accent: "tertiary"
            }
          ],
          outcome: "Real cost per unit, every day, without adding admin headcount"
        },
        {
          type: "services",
          eyebrow: "Services",
          heading: {
            before: "What we ",
            highlight: "do"
          },
          items: [
            {
              title: "Implementation",
              text: "Plant assessment, sensor and terminal install, and the connection to your ERP.",
              bullets: [
                "Free assessment",
                "Hardware included",
                "Live in 3 weeks"
              ],
              accent: "primary"
            },
            {
              title: "Monthly operation",
              text: "We maintain the system, tune the dashboards and train new shifts.",
              bullets: [
                "Support during plant hours",
                "Unlimited adjustments",
                "No minimum contract"
              ],
              accent: "secondary"
            },
            {
              title: "Analysis on demand",
              text: "When a question comes up that the dashboards do not answer, we answer it.",
              bullets: [
                "One-off reports",
                "Profitability analysis per line"
              ],
              accent: "tertiary"
            }
          ]
        },
        {
          type: "pricing",
          eyebrow: "Pricing",
          heading: {
            before: "Simple and ",
            highlight: "no surprises"
          },
          validity: "Prices valid as of January 2026",
          plans: [
            {
              name: "One line",
              price: "USD 890",
              unit: "per month",
              text: "Start with your most critical line and see the numbers before scaling.",
              features: [
                "Up to 6 machines",
                "Hardware and sensors included",
                "Dashboards by shift and operator",
                "ERP connection",
                "Support during plant hours"
              ],
              cta: {
                label: "Book a diagnosis",
                href: "https://calendly.com/vertio/diagnostico",
                external: true
              },
              note: "Initial assessment at no cost"
            },
            {
              name: "Full plant",
              price: "USD 2,400",
              unit: "per month",
              text: "Every line connected, and the comparison between them is where the money shows up.",
              features: [
                "Unlimited machines",
                "Hardware and sensors included",
                "Everything in the previous plan",
                "Comparison across lines and shifts",
                "Profitability analysis per product",
                "Configurable alerts"
              ],
              cta: {
                label: "Book a diagnosis",
                href: "https://calendly.com/vertio/diagnostico",
                external: true
              },
              featured: true,
              note: "No minimum contract"
            }
          ]
        },
        {
          type: "testimonials",
          eyebrow: "Cases",
          heading: {
            before: "What plants already ",
            highlight: "running on data",
            after: " say"
          },
          items: [
            {
              quote: "We found out an entire line was running at a loss on night shifts. We had been doing it for two years.",
              name: "Marcela Ríos",
              role: "Operations Director",
              company: "Metalúrgica Sur"
            },
            {
              quote: "We used to argue about which spreadsheet was right. Now we argue about what to do with the number, which is a far more useful meeting.",
              name: "Diego Paz",
              role: "Plant Manager",
              company: "Plásticos Delta"
            },
            {
              quote: "We cut scrap 18% in the first quarter. We changed no machines: we changed what we were looking at.",
              name: "Laura Vega",
              role: "Head of Production",
              company: "Alimentos Norte"
            }
          ]
        },
        {
          type: "faq",
          eyebrow: "Questions",
          heading: {
            before: "What people ask ",
            highlight: "before starting"
          },
          items: [
            {
              q: "Do I have to change my ERP?",
              a: "No. We connect to the one you already use. If your ERP has no API, we read its database directly. Switching ERPs is a year-long project and it is not needed for this."
            },
            {
              q: "How long until it is running?",
              a: "Three weeks from signature for one line: one for assessment, one for installation and one for calibration with your team. A full plant depends on how many lines it has."
            },
            {
              q: "What if my team does not use it?",
              a: "That is the real risk in these projects, which is why we operate it ourselves for the first months. If your team is not using it after 90 days, we did not deliver and you can cancel with no penalty."
            },
            {
              q: "Do I have to buy the hardware?",
              a: "No. Sensors and terminals are included in the monthly fee. If you cancel, we take them back."
            },
            {
              q: "Does it work with old machines?",
              a: "Usually yes. A machine with no electronics can still be instrumented with external sensors. During the assessment we tell you exactly what can and cannot be measured, before you sign anything."
            },
            {
              q: "Is there a minimum contract?",
              a: "No. Month to month with 30 days notice. We would rather you stay because it works than because you signed."
            }
          ]
        },
        {
          type: "finalCta",
          heading: {
            before: "Start with ",
            highlight: "one line"
          },
          sub: "The assessment is free and tells you exactly what can be measured in your plant before you decide anything.",
          cta: {
            label: "Book a diagnosis",
            href: "https://calendly.com/vertio/diagnostico",
            external: true
          },
          note: "We reply within 24 business hours",
          id: "contacto"
        }
      ],
      },
    },
  },

  nav: {
    es: [
      { label: 'Problema', href: '#problem' },
      { label: 'Por qué nosotros', href: '#differentials' },
      { label: 'Cómo funciona', href: '#solution' },
      { label: 'Precios', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
    en: [
      { label: 'Problem', href: '#problem' },
      { label: 'Why us', href: '#differentials' },
      { label: 'How it works', href: '#solution' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
  },

  headerCta: {
    es: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
    en: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
  },
}
