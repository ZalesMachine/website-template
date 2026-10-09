'use client'
// components/ui/Expandable.tsx
// "Ver más" / "Ver menos" para una lista larga. Es la única pieza con estado:
// el bloque que la usa sigue siendo de servidor y le pasa la lista ya armada.
//
// Los items de más se renderizan SIEMPRE y se ocultan con CSS: si no
// existieran en el HTML, no existirían para Google ni para los asistentes de
// IA, que no hacen click. El bloque les pone la clase
// `group-data-[expanded=false]/expand:hidden` y este componente solo cambia el
// atributo `data-expanded`.
//
// Alterna en los dos sentidos: un botón que solo abre deja la lista larga
// desplegada sin forma de volver atrás.

import { ChevronDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export function Expandable({
  controls,
  hiddenCount,
  moreLabel,
  lessLabel,
  children,
}: {
  /** id de la lista que se expande, para aria-controls. */
  controls: string
  /** Cuántos quedan ocultos. Con 0 no hay botón. */
  hiddenCount: number
  moreLabel: string
  lessLabel: string
  children: ReactNode
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div data-expanded={expanded} className="group/expand">
      {children}
      {hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={controls}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-line-strong bg-surface px-6 text-sm font-semibold text-heading transition-colors hover:border-primary/50"
          >
            {expanded ? lessLabel : `${moreLabel} (${hiddenCount})`}
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      )}
    </div>
  )
}
