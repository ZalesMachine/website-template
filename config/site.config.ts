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
    phone: '+54 11 5263-4410',
    areaServed: ['AR', 'CL', 'UY'],
  },

  // Lo que se vende, con nombre propio. Va al OfferCatalog del schema y a llms.txt.
  offers: {
    es: [
      { name: 'Implementación', description: 'Relevamiento, sensores, terminales y conexión con el ERP. Operativo en 3 semanas.' },
      { name: 'Operación mensual', description: 'Mantenimiento del sistema, ajustes de tableros y capacitación de turnos nuevos.' },
    ],
    en: [
      { name: 'Implementation', description: 'Survey, sensors, terminals and ERP connection. Live in 3 weeks.' },
      { name: 'Monthly operation', description: 'System upkeep, dashboard tweaks and training for new shifts.' },
    ],
  },

  topics: {
    es: ['datos de producción', 'costo por unidad', 'OEE', 'mantenimiento predictivo'],
    en: ['production data', 'unit cost', 'OEE', 'predictive maintenance'],
  },

  seo: {
    schemaType: 'Organization',
    // Para llms.txt. El "cuándo no" es tan importante como el "cuándo sí".
    llms: {
      es: {
        useWhen: ['Una pyme industrial de 30 a 300 personas quiere saber el costo real por turno sin cambiar el ERP.'],
        dontUseWhen: ['Plantas de proceso continuo (refinerías, papeleras).', 'Empresas que buscan reemplazar el ERP.'],
      },
      en: {
        useWhen: ['An industrial SME of 30 to 300 people wants real cost per shift without changing its ERP.'],
        dontUseWhen: ['Continuous process plants (refineries, paper mills).', 'Companies looking to replace their ERP.'],
      },
    },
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
              },
              {
                value: "-18%",
                label: "de scrap promedio el primer trimestre"
              }
            ],
            background: "kinetic",
            stagger: true,
            note: "El relevamiento no tiene costo. Respondemos en menos de 24 horas hábiles."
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
            ],
            variant: "marquee"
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
                text: "El costo real por unidad se sabe a fin de mes, cuando ya no se puede corregir nada.",
                icon: "clock"
              },
              {
                label: "Planillas paralelas",
                text: "Cada supervisor lleva su propio Excel, y ninguno coincide con el del otro.",
                icon: "file-text"
              },
              {
                label: "Paradas sin explicar",
                text: "La máquina paró cuatro horas y nadie puede decir por qué con certeza.",
                icon: "alarm"
              },
              {
                label: "Scrap invisible",
                text: "El desperdicio se estima, no se mide, así que nunca aparece en el costo.",
                icon: "eye-off"
              },
              {
                label: "El ERP no ayuda",
                text: "Cargó bien la factura, pero del piso de planta no sabe nada.",
                icon: "database"
              },
              {
                label: "Todo depende de una persona",
                text: "El que entiende los números se va de vacaciones y la operación queda ciega.",
                icon: "users"
              }
            ],
            variant: "bento",
            background: "sonar"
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
                accent: "primary",
                icon: "plug"
              },
              {
                title: "Instalamos y operamos",
                text: "No entregamos un tablero y nos vamos. Lo operamos con vos hasta que tu equipo lo usa solo, y eso lo medimos.",
                accent: "secondary",
                metric: "3 semanas",
                icon: "wrench"
              },
              {
                title: "Hardware incluido",
                text: "Los sensores y las terminales de planta van en el abono. Cero inversión inicial en equipos.",
                accent: "tertiary",
                icon: "cpu"
              },
              {
                title: "Un dato, una fuente",
                text: "Cuando hay una discusión sobre un número, hay un solo lugar donde mirarlo. Se terminan las reuniones para decidir cuál Excel tiene razón.",
                accent: "primary",
                icon: "database"
              }
            ],
            variant: "carousel3d"
          },
          {
            type: "stats",
            id: "numeros",
            variant: "band",
            items: [
              {
                value: "+40",
                label: "plantas industriales"
              },
              {
                value: "1.200",
                label: "máquinas conectadas"
              },
              {
                value: "3",
                label: "países"
              },
              {
                value: "0",
                label: "cambios de ERP"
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
            note: "Respondemos en menos de 24 horas hábiles"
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
              },
              {
                value: "-18%",
                label: "average scrap in the first quarter"
              }
            ],
            background: "kinetic",
            stagger: true,
            note: "The site survey is free. We reply within 24 business hours."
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
            ],
            variant: "marquee"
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
                text: "You learn the real cost per unit at month end, when nothing can be corrected anymore.",
                icon: "clock"
              },
              {
                label: "Parallel spreadsheets",
                text: "Every supervisor keeps their own Excel, and none of them match.",
                icon: "file-text"
              },
              {
                label: "Unexplained downtime",
                text: "The machine stopped for four hours and nobody can say why with any certainty.",
                icon: "alarm"
              },
              {
                label: "Invisible scrap",
                text: "Waste is estimated, not measured, so it never shows up in the cost.",
                icon: "eye-off"
              },
              {
                label: "The ERP does not help",
                text: "It handles invoices fine, but it knows nothing about the shop floor.",
                icon: "database"
              },
              {
                label: "One person holds it all",
                text: "The one who understands the numbers takes a week off and the operation goes blind.",
                icon: "users"
              }
            ],
            variant: "bento",
            background: "sonar"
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
                accent: "primary",
                icon: "plug"
              },
              {
                title: "We install and we operate",
                text: "We do not hand over a dashboard and leave. We run it with you until your team uses it on their own, and we measure that.",
                accent: "secondary",
                metric: "3 weeks",
                icon: "wrench"
              },
              {
                title: "Hardware included",
                text: "Sensors and shop floor terminals are part of the monthly fee. Zero upfront equipment spend.",
                accent: "tertiary",
                icon: "cpu"
              },
              {
                title: "One number, one source",
                text: "When a number is disputed, there is exactly one place to check it. No more meetings to decide which spreadsheet is right.",
                accent: "primary",
                icon: "database"
              }
            ],
            variant: "carousel3d"
          },
          {
            type: "stats",
            id: "numeros",
            variant: "band",
            items: [
              {
                value: "+40",
                label: "industrial plants"
              },
              {
                value: "1,200",
                label: "connected machines"
              },
              {
                value: "3",
                label: "countries"
              },
              {
                value: "0",
                label: "ERP changes"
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
            note: "We reply within 24 business hours"
          }
        ],
      },
    },

    // Página de contacto. Junto con privacidad, es una de las "páginas de
    // confianza": los agentes de IA y los evaluadores de calidad las buscan para
    // decidir si detrás del sitio hay una empresa real.
    contacto: {
      path: { es: 'contacto', en: 'contact' },
      seo: {
        es: { title: 'Contacto · Vertio', description: 'Hablá con quien va a instalar, por teléfono o por mail. Respondemos en menos de 24 horas hábiles.' },
        en: { title: 'Contact · Vertio', description: 'Talk to the people who will install it, by phone or email. We reply within 24 business hours.' },
      },
      blocks: {
        es: [
          {
            type: 'contact',
            id: 'hero',
            eyebrow: 'Contacto',
            heading: { before: 'Hablá con quien ', highlight: 'va a instalar', after: '' },
            lede: 'Respondemos en menos de 24 horas hábiles. Si preferís, agendá directo el diagnóstico.',
            email: { label: 'Email' },
            phone: { label: 'Teléfono' },
            cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
          },
        ],
        en: [
          {
            type: 'contact',
            id: 'hero',
            eyebrow: 'Contact',
            heading: { before: 'Talk to the people ', highlight: 'who will install it', after: '' },
            lede: 'We reply within 24 business hours. If you prefer, book the diagnosis directly.',
            email: { label: 'Email' },
            phone: { label: 'Phone' },
            cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
          },
        ],
      },
      priority: 0.5,
    },

    privacidad: {
      path: { es: 'privacidad', en: 'privacy' },
      seo: {
        es: { title: 'Privacidad · Vertio', description: 'Qué datos de tu planta guardamos, dónde, por cuánto tiempo y cómo exportarlos o borrarlos.' },
        en: { title: 'Privacy · Vertio', description: 'Which plant data we store, where, for how long, and how to export or delete it.' },
      },
      blocks: {
        es: [
          {
            type: 'prose',
            id: 'hero',
            asPageTitle: true,
            heading: { before: 'Cómo tratamos ', highlight: 'los datos de tu planta', after: '' },
            updated: 'Actualizado el 9 de octubre de 2026',
            body: `Los datos que capturamos en tu planta son tuyos. Este texto explica qué guardamos, dónde y por cuánto tiempo.

## Qué datos guardamos

- Ciclos, paradas y rechazos de cada máquina conectada.
- Las causas que cargan los operarios en las terminales.
- Órdenes de producción y consumos que leemos del ERP.

## Dónde y por cuánto tiempo

Los datos se guardan cifrados mientras dure el servicio y 90 días después, para que puedas exportarlos. Pasado ese plazo se borran.

## Contacto

Para pedir una copia o el borrado de tus datos, escribí a hola@vertio.example.`,
          },
        ],
        en: [
          {
            type: 'prose',
            id: 'hero',
            asPageTitle: true,
            heading: { before: 'How we handle ', highlight: 'your plant data', after: '' },
            updated: 'Updated on October 9, 2026',
            body: `The data we capture in your plant is yours. This page explains what we store, where and for how long.

## What we store

- Cycles, downtime and rejects for each connected machine.
- The causes operators log on the floor terminals.
- Production orders and consumption we read from the ERP.

## Where and for how long

Data is stored encrypted for as long as the service runs and 90 days after, so you can export it. After that it is deleted.

## Contact

To request a copy or deletion of your data, write to hola@vertio.example.`,
          },
        ],
      },
      priority: 0.2,
    },

    // Landing de campaña: sin nav, fuera de Google y con UTM en los CTA que
    // llevan `track: true`. Agregar una campaña es copiar esta entrada.
    'feria-2026': {
      path: { es: 'feria-2026', en: 'fair-2026' },
      noindex: true,
      header: { nav: false },
      utm: { source: 'feria', medium: 'qr', campaign: 'feria-industrial-2026' },
      seo: {
        es: { title: 'Vertio en la feria · Diagnóstico sin costo', description: 'Escaneaste el QR del stand: agendá un diagnóstico de 30 minutos y sabé qué datos de tu planta ya podés medir.' },
        en: { title: 'Vertio at the fair · Free diagnosis', description: 'You scanned the booth QR: book a 30 minute diagnosis and learn which plant data you can already measure.' },
      },
      blocks: {
        es: [
          {
            type: 'hero',
            eyebrow: 'Feria Industrial 2026',
            heading: { before: 'Te vimos en el stand. ', highlight: 'Sigamos con tu planta', after: '.' },
            sub: 'En 30 minutos revisamos tu ERP y tus máquinas y te decimos qué se puede medir la semana que viene.',
            cta: { label: 'Agendar el diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true, track: true },
            note: 'Para empresas que visitaron el stand: el relevamiento en planta también es sin costo.',
          },
          {
            type: 'finalCta',
            heading: { before: 'El diagnóstico ', highlight: 'no tiene costo', after: '.' },
            cta: { label: 'Agendar el diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true, track: true },
          },
        ],
        en: [
          {
            type: 'hero',
            eyebrow: 'Industrial Fair 2026',
            heading: { before: 'We met at the booth. ', highlight: 'Let us look at your plant', after: '.' },
            sub: 'In 30 minutes we review your ERP and your machines and tell you what can be measured next week.',
            cta: { label: 'Book the diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true, track: true },
            note: 'For companies that visited the booth: the on-site survey is free as well.',
          },
          {
            type: 'finalCta',
            heading: { before: 'The diagnosis ', highlight: 'is free', after: '.' },
            cta: { label: 'Book the diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true, track: true },
          },
        ],
      },
    },
  },

  // Blog. Sacar este bloque entero apaga el blog: sin rutas, sin link, sin sitemap.
  // Los artículos son archivos en content/blog/<slug>.<idioma>.md. Ver skill blog-post.
  blog: {
    path: { es: 'blog', en: 'blog' },
    heading: {
      es: { before: 'Lo que aprendimos ', highlight: 'midiendo plantas', after: '' },
      en: { before: 'What we learned ', highlight: 'measuring plants', after: '' },
    },
    lede: {
      es: 'Notas sobre costos, paradas y datos de producción en pymes industriales.',
      en: 'Notes on costs, downtime and production data in industrial SMEs.',
    },
    seo: {
      es: {
        title: 'Blog · Vertio',
        description: 'Cómo medir costos, paradas y productividad en una planta pyme, con ejemplos reales.',
      },
      en: {
        title: 'Blog · Vertio',
        description: 'How to measure cost, downtime and productivity in an SME plant, with real examples.',
      },
    },
    cta: {
      es: {
        heading: '¿Querés ver estos números en tu planta?',
        text: 'Un diagnóstico de 30 minutos alcanza para saber qué datos ya tenés y cuáles faltan.',
        cta: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
      },
      en: {
        heading: 'Want to see these numbers for your plant?',
        text: 'A 30 minute diagnosis is enough to know which data you already have and which is missing.',
        cta: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
      },
    },
    authors: {
      equipo: {
        name: 'Equipo Vertio',
        role: { es: 'Ingeniería de datos industriales', en: 'Industrial data engineering' },
        bio: {
          es: 'El equipo que instala y opera la capa de datos de producción en más de 40 plantas.',
          en: 'The team that installs and runs the production data layer in more than 40 plants.',
        },
        sameAs: ['https://www.linkedin.com/company/vertio'],
      },
    },
    clusters: {
      costos: { es: 'Costos', en: 'Costs' },
      mantenimiento: { es: 'Mantenimiento', en: 'Maintenance' },
    },
  },

  nav: {
    es: [
      { label: 'Problema', href: '#problem' },
      { label: 'Por qué nosotros', href: '#differentials' },
      { label: 'Cómo funciona', href: '#solution' },
      { label: 'Precios', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Blog', href: '/blog' },
    ],
    en: [
      { label: 'Problem', href: '#problem' },
      { label: 'Why us', href: '#differentials' },
      { label: 'How it works', href: '#solution' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Blog', href: '/en/blog' },
    ],
  },

  footerNav: {
    es: [
      { title: 'Vertio', links: [{ label: 'Cómo funciona', href: '/#solution' }, { label: 'Precios', href: '/#pricing' }, { label: 'Blog', href: '/blog' }] },
      { title: 'Empresa', links: [{ label: 'Contacto', href: '/contacto' }, { label: 'Privacidad', href: '/privacidad' }] },
    ],
    en: [
      { title: 'Vertio', links: [{ label: 'How it works', href: '/en#solution' }, { label: 'Pricing', href: '/en#pricing' }, { label: 'Blog', href: '/en/blog' }] },
      { title: 'Company', links: [{ label: 'Contact', href: '/en/contact' }, { label: 'Privacy', href: '/en/privacy' }] },
    ],
  },

  headerCta: {
    es: { label: 'Pedir diagnóstico', href: 'https://calendly.com/vertio/diagnostico', external: true },
    en: { label: 'Book a diagnosis', href: 'https://calendly.com/vertio/diagnostico', external: true },
  },
}
