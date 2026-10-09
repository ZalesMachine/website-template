// components/blocks/Process.tsx
// "Cómo funciona": el proceso real, etapa por etapa.
//
// Publicar el proceso completo es el movimiento más contraintuitivo de la
// landing y es el que más trabaja. Lo que no se copia leyéndolo es la
// ejecución; lo que sí logra es bajar la incertidumbre de "qué pasa después de
// que firmo", que es la pregunta que frena la decisión.
//
// Cada etapa lleva quién la ejecuta y qué recibe el cliente al final, porque
// una lista de etapas sin entregable es un organigrama y no dice nada.
//
// Línea de tiempo vertical, también en escritorio: una grilla de tres columnas
// a 375px vuelve ilegible el entregable, y el orden es parte del mensaje.
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { ProcessBlock } from '@/config/blocks/process'
import { accentClass } from '@/config/theme.config'
import type { Lang } from '@/config/types'

/** La línea, en el acento a baja opacidad: tiene que guiar sin competir con las tarjetas. */
const LINE = { primary: 'bg-primary/25', secondary: 'bg-secondary/25', tertiary: 'bg-tertiary/25' } as const

/** Brillo corto y del color pleno: el punto es una luz chica, no un halo. */
const GLOW = {
  primary: 'shadow-[0_0_8px_var(--accent-primary)]',
  secondary: 'shadow-[0_0_8px_var(--accent-secondary)]',
  tertiary: 'shadow-[0_0_8px_var(--accent-tertiary)]',
} as const

export function Process({ block }: { block: ProcessBlock; lang: Lang }) {
  const role = block.accent ?? 'primary'
  const a = accentClass[role]

  return (
    <Section id={block.id ?? 'process'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent={role} align="left" />

      <div className="relative">
        <div aria-hidden="true" className={`absolute bottom-2 left-[7px] top-2 w-px ${LINE[role]}`} />

        <ol className="space-y-5">
          {block.steps.map((s, i) => (
            // El li va afuera de MotionWrapper: un div entre <ol> y <li> es HTML
            // inválido, y los lectores de pantalla dejan de anunciar "1 de 6".
            <li key={s.name} className="min-w-0">
              <MotionWrapper delay={Math.min(i, 5) * 0.05} className="relative pl-8">
                {/* El borde del color de fondo recorta la línea alrededor del
                    punto: se lee como un nodo sobre el cable y no como un
                    círculo apoyado encima. */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[9px] h-[15px] w-[15px] rounded-full border-2 border-background ${a.dot} ${GLOW[role]}`}
                />

                <div className="rounded-card border border-line bg-surface p-5 transition-colors duration-200 hover:border-line-strong">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className={`font-mono text-[12.5px] font-medium tracking-[0.12em] ${a.text}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-semibold leading-tight text-heading">{s.name}</h3>
                  </div>

                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">{s.text}</p>

                  {(s.owner || s.deliverable) && (
                    <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
                      {s.owner && <span className="font-mono text-[12px] text-faint">{s.owner}</span>}
                      {s.deliverable && (
                        <span className={`text-[13px] font-medium opacity-90 ${a.text}`}>
                          <span aria-hidden="true">→ </span>
                          {s.deliverable}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </MotionWrapper>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
