// components/sections/Faq.tsx
// Preguntas frecuentes, con FAQPage en JSON-LD.
//
// Es la sección con mejor relación esfuerzo/resultado de toda la landing, por
// dos motivos distintos:
//  · Comercial: resuelve las objeciones que hoy se contestan por mail una por
//    una, y baja la fricción para llegar a la reunión.
//  · AEO: es contenido en formato pregunta/respuesta, que es exactamente lo que
//    los asistentes de IA citan cuando alguien les pregunta por el rubro.
//
// Sobre el rich result de Google: lo restringió y ya casi no muestra el
// desplegable en el buscador. El schema se pone igual, pero por el canal de IA,
// no por las estrellitas.
//
// La regla que la hace útil: incluir las preguntas incómodas. Precio, plazos,
// qué pasa si no funciona, qué no hacen. Una FAQ que solo tiene preguntas
// cómodas se lee como folleto y no responde nada de lo que frena la decisión.
//
// El FAQPage en JSON-LD no se emite acá sino en PageView, que junta las
// preguntas de todos los bloques faq de la página: dos FAQPage en una misma URL
// es un error que Search Console marca.
//
// Implementada con <details>/<summary>: funciona sin JavaScript, es accesible
// por teclado de fábrica y el contenido está en el HTML inicial, así que los
// crawlers lo leen aunque esté colapsado.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { FaqBlock } from '@/config/blocks'

export function Faq({ block }: { block: FaqBlock }) {
  return (
    <Section id={block.id ?? 'faq'}>
      <SectionHeader
        eyebrow={block.eyebrow}
        heading={block.heading}
        lede={block.lede}
        accent="tertiary"
      />

      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {block.items.map((item, i) => (
          <MotionWrapper key={item.q} delay={i * 0.04}>
            <details className="group rounded-card border border-line bg-surface transition-colors hover:border-line-strong open:border-line-strong">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15.5px] font-medium text-heading [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-lg leading-none text-primary transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{item.a}</p>
            </details>
          </MotionWrapper>
        ))}
      </div>
    </Section>
  )
}
