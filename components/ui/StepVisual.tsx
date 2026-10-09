// components/ui/StepVisual.tsx
// El dibujo del mecanismo de un paso de "cómo funciona" (un cliente).
//
// Formato TIRA: ancho completo de la columna y poca altura. En una caja
// cuadrada chica al costado del texto, una onda de treinta barras se veía como
// una sola línea y la grilla de criterios como un código QR. El mismo dibujo, a
// lo ancho, se lee de una.
//
// NINGUNO LLEVA TEXTO, a propósito. Una captura de pantalla falsa del producto
// es una promesa que la demo después tiene que cumplir; un dibujo abstracto
// muestra el mecanismo sin mentir sobre la interfaz.
//
// Todo es CSS y SVG: escala a cualquier ancho, pesa cero y toma el color del
// acento del paso. Server component.

import { accentClass } from '@/config/theme.config'
import type { AccentRole } from '@/config/types'

/** Alturas fijas y no aleatorias: con Math.random() el dibujo sale distinto en
 *  el servidor y en el cliente, y React tira un error de hidratación. */
const WAVE = [
  14, 30, 52, 26, 66, 88, 48, 72, 96, 58, 36, 78, 100, 64, 40, 82, 54, 32, 70, 44, 22, 60, 86, 46, 28, 74, 92, 52,
  34, 64, 90, 44, 26, 68, 84, 38,
]

/** Las celdas "cumplidas" de la grilla de criterios. */
const SCORED = new Set([0, 1, 3, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25, 26, 28, 29, 31])
const CELLS = 36

const CURVE = [6, 16, 12, 28, 24, 38, 46, 40, 58, 66, 62, 80, 88, 84, 96]
const LINE = CURVE.map((v, i) => `${i === 0 ? 'M' : 'L'} ${(i / (CURVE.length - 1)) * 100} ${30 - (v / 100) * 28}`).join(' ')

export type StepVisualKind = 'waveform' | 'criteria' | 'progress'

export function StepVisual({ kind, accent }: { kind: StepVisualKind; accent: AccentRole }) {
  const a = accentClass[accent]

  return (
    <div aria-hidden="true" className={`mt-4 overflow-hidden rounded-card ${a.bgSoft} px-4 py-3`}>
      {kind === 'waveform' && (
        <div className="flex h-12 w-full items-center gap-[2px]">
          {WAVE.map((h, i) => (
            <span
              key={i}
              className={`min-w-[2px] flex-1 rounded-full ${a.dot}`}
              style={{ height: `${h}%`, opacity: 0.28 + (h / 100) * 0.72 }}
            />
          ))}
        </div>
      )}

      {kind === 'criteria' && (
        <div className="flex h-12 w-full items-center gap-[3px]">
          {Array.from({ length: CELLS }, (_, i) => (
            <span
              key={i}
              className={`h-5 min-w-[4px] flex-1 rounded-[2px] ${SCORED.has(i) ? a.dot : 'bg-line'}`}
              style={SCORED.has(i) ? { opacity: 0.4 + (i % 5) * 0.15 } : undefined}
            />
          ))}
        </div>
      )}

      {kind === 'progress' && (
        <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={`h-12 w-full ${a.text}`}>
          <path d={`${LINE} L 100 30 L 0 30 Z`} fill="currentColor" opacity="0.12" />
          <path
            d={LINE}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  )
}
