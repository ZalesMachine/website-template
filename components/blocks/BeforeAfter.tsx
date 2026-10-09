// components/blocks/BeforeAfter.tsx
// Antes y después: dos artefactos reales lado a lado, con los errores marcados
// en uno y los aciertos anotados en el otro.
//
// Es la forma concreta del anti-posicionamiento. Decir "no hacemos esto" con
// adjetivos no convence; mostrar la pieza mala con cada error señalado sí,
// porque el lector ya recibió (o ya hizo) una igual y se reconoce. Y al lado,
// la misma pieza bien hecha, con las mismas condiciones: así la diferencia es
// la forma de trabajar, no el caso elegido.
//
// Las notas van numeradas al pie de cada artefacto y no como tooltip: un
// tooltip no existe en un teléfono ni para un lector de pantalla, y la nota es
// justamente la parte que explica.
//
// El rojo del "antes" es el de `danger`, el único lugar donde ese color aparece
// además de los dolores del cliente: acá también significa "esto está mal".
//
// Server component.

import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { Artifact, ArtifactSegment, BeforeAfterBlock } from '@/config/blocks/before-after'
import type { Lang } from '@/config/types'

type Side = 'before' | 'after'

const STYLE = {
  before: {
    card: 'border border-danger/30 bg-surface',
    label: 'text-danger',
    chip: 'border-danger/30 bg-danger/10 text-danger',
  },
  after: {
    card: 'gradient-card',
    label: 'text-primary-strong',
    chip: 'border-primary/30 bg-primary/10 text-primary-strong',
  },
} as const

/** box-decoration-clone: si el tramo marcado cae en dos renglones, cada
 *  renglón lleva su propio fondo y no un bloque cortado a la mitad. */
const MARK = {
  bad: 'rounded-[3px] bg-danger/10 underline decoration-danger/60 decoration-wavy underline-offset-4 [box-decoration-break:clone]',
  good: 'rounded-[3px] bg-primary/10 px-1 text-primary-strong [box-decoration-break:clone]',
} as const

/** Iniciales del remitente, para el avatar. Es el nombre del config, no texto nuevo. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

function ArtifactCard({ artifact, side }: { artifact: Artifact; side: Side }) {
  const s = STYLE[side]
  // Numeración de las notas, en orden de aparición. Se calcula antes de pintar
  // para que el número del texto y el del pie salgan de la misma cuenta.
  const notes: string[] = []
  const numbered = artifact.paragraphs.map((p) =>
    p.map((seg) => {
      if (!seg.note) return { seg, n: 0 }
      notes.push(seg.note)
      return { seg, n: notes.length }
    }),
  )

  const renderSeg = ({ seg, n }: { seg: ArtifactSegment; n: number }, k: number) => (
    <span key={k}>
      <span className={seg.mark ? MARK[seg.mark] : undefined}>{seg.text}</span>
      {n > 0 && (
        <sup className={`ml-0.5 font-mono text-[10px] font-semibold ${s.label}`}>{n}</sup>
      )}
    </span>
  )

  return (
    <article className={`flex h-full min-w-0 flex-col overflow-hidden rounded-card ${s.card}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line px-4 py-2.5">
        <span className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${s.label}`}>
          {artifact.label}
        </span>
        {artifact.caption && <span className="font-mono text-[10.5px] text-faint">{artifact.caption}</span>}
      </div>

      <div className="flex flex-col gap-3 p-5 text-[14px] leading-relaxed">
        {artifact.from && (
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-heading/10 font-mono text-[11px] text-muted"
            >
              {initials(artifact.from)}
            </span>
            <span className="text-sm font-semibold text-heading">{artifact.from}</span>
          </div>
        )}
        {artifact.title && <p className="text-sm font-semibold text-heading">{artifact.title}</p>}
        {artifact.meta && artifact.meta.length > 0 && (
          <div className="rounded-lg border border-line bg-background/40 px-3 py-2 font-mono text-[10.5px] leading-relaxed text-muted">
            {artifact.meta.map((m) => (
              <div key={m}>{m}</div>
            ))}
          </div>
        )}

        {numbered.map((p, i) => {
          // Un párrafo que es un solo error se marca entero, con la barra al
          // costado: se lee como "todo este párrafo sobra", que es distinto de
          // una frase mal elegida adentro de un párrafo que está bien.
          const whole = p.length === 1 && p[0].seg.mark === 'bad'
          return (
            <p
              key={i}
              className={
                whole
                  ? 'rounded-r border-l-2 border-danger/60 bg-danger/10 py-0.5 pl-2.5 text-body'
                  : 'text-body'
              }
            >
              {whole ? (
                <>
                  {p[0].seg.text}
                  {p[0].n > 0 && (
                    <sup className={`ml-0.5 font-mono text-[10px] font-semibold ${s.label}`}>{p[0].n}</sup>
                  )}
                </>
              ) : (
                p.map(renderSeg)
              )}
            </p>
          )
        })}
      </div>

      {notes.length > 0 && (
        <ol className="mt-auto flex flex-wrap gap-1.5 border-t border-line px-4 py-3">
          {notes.map((note, i) => (
            <li
              key={`${note}-${i}`}
              className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] leading-snug ${s.chip}`}
            >
              {i + 1} · {note}
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}

export function BeforeAfter({ block }: { block: BeforeAfterBlock; lang: Lang }) {
  return (
    <Section id={block.id ?? 'before-after'}>
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="primary" />

      <div className="mx-auto grid max-w-5xl items-stretch gap-5 md:grid-cols-2">
        <MotionWrapper direction="up" delay={0.1} className="h-full min-w-0">
          <ArtifactCard artifact={block.before} side="before" />
        </MotionWrapper>
        <MotionWrapper direction="up" delay={0.2} className="h-full min-w-0">
          <ArtifactCard artifact={block.after} side="after" />
        </MotionWrapper>
      </div>
    </Section>
  )
}
