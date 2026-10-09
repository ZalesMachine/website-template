'use client'
// components/blocks/ComparisonMatrixTable.tsx
// La tabla de la matriz comparativa, con el barrido lateral que va encendiendo
// una columna por vez.
//
// Es cliente porque necesita scroll, temporizador y estado; el encabezado de la
// sección sigue en el servidor (ComparisonMatrix.tsx).
//
// PROGRESIVO SIN ROMPER NADA SI NO HAY JS
//
// El estado arranca en "todo prendido". Sin JavaScript, con
// prefers-reduced-motion, o para un crawler, la tabla se lee completa y nunca
// queda contenido atenuado para siempre. Solo cuando el efecto de montaje decide
// que corresponde animar, apaga las columnas y empieza el barrido. La sección
// suele vivir bien abajo de la página, así que ese cambio ocurre mucho antes de
// que alguien la mire: no se ve ningún parpadeo.
//
// DOS MOTORES PARA EL MISMO CONTADOR
//
// 1. Scroll: el avance se calcula del progreso de la sección atravesando el
//    viewport, no de contar eventos de scroll. Contar eventos hace que el efecto
//    dependa de si el mouse tiene rueda gruesa o fina; el progreso es el mismo
//    para todos.
// 2. Inactividad: si no hay scroll, un temporizador avanza igual hasta prender
//    todo. El contador es monótono: scrollear para arriba no vuelve a apagar
//    columnas.

import { useEffect, useMemo, useRef, useState } from 'react'
import type { MatrixCell, MatrixColumn } from '@/config/blocks/comparison-matrix'

type Tone = 'primary' | 'secondary' | 'tertiary' | 'neutral'

/**
 * Cada tono, en canales para poder bajarle la opacidad sin escribir el color.
 *
 * `line` es el borde del rectángulo y va fuerte: es lo que tiene que predominar
 * cuando la columna se prende. `wash` es el relleno, casi imperceptible, porque
 * cinco rellenos fuertes lado a lado tapan el texto.
 */
const TONE: Record<Tone, { rgb: string; text: string; line: number; wash: number }> = {
  primary: { rgb: 'var(--accent-primary-rgb)', text: 'text-primary-strong', line: 0.55, wash: 0.05 },
  secondary: { rgb: 'var(--accent-secondary-rgb)', text: 'text-secondary', line: 0.55, wash: 0.05 },
  tertiary: { rgb: 'var(--accent-tertiary-rgb)', text: 'text-tertiary', line: 0.55, wash: 0.05 },
  neutral: { rgb: 'var(--heading-rgb)', text: 'text-heading', line: 0.28, wash: 0.035 },
}

/** El orden alterna familias a propósito: con tres acentos y cinco columnas,
 *  dos vecinas del mismo tono se leen como la misma alternativa. */
const ROTATION: Tone[] = ['secondary', 'tertiary', 'neutral']

/** La línea que separa filas dentro de un rectángulo. */
const ROW_LINE = 'rgba(var(--heading-rgb), 0.07)'

/**
 * Ritmo del barrido: una columna cada tanto, como techo.
 *
 * El progreso de scroll solo no alcanza. Si alguien llega a la sección de un
 * salto (un ancla, la rueda de un trackpad, `scrollIntoView`) el progreso pasa
 * de 0 a 1 en un cuadro y todas las columnas se prenden juntas: no se ve ningún
 * barrido. Separando "hasta dónde hay que prender" de "cuándo se prende la
 * siguiente", el efecto se ve siempre.
 */
const STEP_MS = 750

/** Sin scroll por este tiempo, el barrido sigue solo hasta el final. */
const IDLE_MS = 1100

function tonesFor(columns: MatrixColumn[]): Tone[] {
  let k = 0
  return columns.map((c) => {
    if (c.accent) return c.accent
    if (c.highlight) return 'primary'
    return ROTATION[k++ % ROTATION.length]
  })
}

/** Tilde: disco lleno con el check calado. Es lo que hace escaneable la columna. */
function Yes({ featured }: { featured: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
        featured
          ? 'bg-primary-strong text-on-primary shadow-[0_0_12px_var(--accent-primary-22)]'
          : 'bg-heading/30 text-background'
      }`}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
        <path
          d="M2.5 6.3l2.2 2.2 4.8-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

/**
 * Ausencia: anillo hueco con un guion.
 *
 * Un guion y no una cruz a propósito: ocho cruces en una tabla hacen ruido y
 * compiten con los tildes, y el contraste que importa acá es lleno contra
 * vacío, no verde contra rojo. El rojo del sistema significa un problema del
 * cliente, no una alternativa.
 */
function No() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-heading/15"
    >
      <span className="h-px w-2 bg-heading/30" />
    </span>
  )
}

/** A medias: el anillo con la mitad llena. Se lee entre el tilde y el vacío. */
function Partial({ featured }: { featured: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-5 w-5 overflow-hidden rounded-full border ${
        featured ? 'border-primary/60' : 'border-heading/30'
      }`}
    >
      <span
        className={`absolute inset-y-0 left-0 w-1/2 ${featured ? 'bg-primary-strong/70' : 'bg-heading/30'}`}
      />
    </span>
  )
}

function Verdict({
  value,
  featured,
  labels,
}: {
  value: MatrixCell
  featured: boolean
  labels: { yes: string; no: string; partial: string }
}) {
  if (typeof value === 'string' && value !== 'partial') {
    return (
      <span
        className={`font-mono text-[11px] font-semibold leading-snug ${
          featured ? 'text-primary-strong' : 'text-muted'
        }`}
      >
        {value}
      </span>
    )
  }
  // El texto accesible va en un span propio: el icono es aria-hidden, así que
  // sin esto la celda quedaría vacía para un lector de pantalla.
  const label = value === 'partial' ? labels.partial : value ? labels.yes : labels.no
  return (
    <>
      {value === 'partial' ? <Partial featured={featured} /> : value ? <Yes featured={featured} /> : <No />}
      <span className="sr-only">{label}</span>
    </>
  )
}

export function ComparisonMatrixTable({
  columns,
  rows,
  caption,
  swipeHint,
  labels,
}: {
  columns: MatrixColumn[]
  rows: { criterion: string; cells: MatrixCell[] }[]
  caption: string
  swipeHint?: string
  labels: { yes: string; no: string; partial: string }
}) {
  const tones = useMemo(() => tonesFor(columns), [columns])
  const hl = columns.findIndex((c) => c.highlight)

  // El orden de encendido: todas menos la destacada, de izquierda a derecha.
  // La destacada no entra en el barrido porque arranca prendida.
  const order = useMemo(() => columns.map((_, i) => i).filter((i) => i !== hl), [columns, hl])
  const steps = order.length
  // Sin columna destacada se arranca con la primera prendida: una tabla
  // entera apagada no dice qué se está comparando.
  const start = hl >= 0 ? 0 : 1

  const [lit, setLit] = useState(steps) // por defecto: todo prendido
  const [armed, setArmed] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const litRef = useRef(steps)

  useEffect(() => {
    litRef.current = lit
  }, [lit])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setArmed(true)
    setLit(start)
    litRef.current = start
  }, [start])

  useEffect(() => {
    if (!armed) return
    const el = wrap.current
    if (!el) return

    // Hasta dónde HAY que prender. El scroll lo sube; la inactividad lo lleva
    // al final. Que se prenda es otra cosa, y la maneja el caminador.
    let target = start
    let idle: ReturnType<typeof setTimeout> | undefined
    let walker: ReturnType<typeof setInterval> | undefined
    let visible = false

    // El pin existe solo en escritorio, y su regla es una media query de CSS:
    // acá no se puede asumir. Se mira si de hecho hay recorrido fijado (el
    // contenedor mide más que una pantalla) y si no, se cae al cálculo normal.
    const pin = el.closest<HTMLElement>('.matrix-pin')

    /** Recorrido fijado disponible, o 0 si no hay pin activo. */
    const pinRun = () => {
      if (!pin) return 0
      const run = pin.getBoundingClientRect().height - window.innerHeight
      return run > 40 ? run : 0
    }

    const fromScroll = () => {
      const run = pinRun()
      if (pin && run) {
        // Progreso dentro del pin, completo al 70% del recorrido: quedan todas
        // prendidas un momento antes de que la sección se suelte.
        const p = -pin.getBoundingClientRect().top / (run * 0.7)
        return Math.ceil(Math.max(0, Math.min(1, p)) * steps)
      }
      const r = el.getBoundingClientRect()
      // Sin pin: ventana de 1,3 pantallas. Con 0,8 el barrido se completaba
      // antes de que la sección terminara de entrar.
      const p = (window.innerHeight - r.top) / (window.innerHeight * 1.3)
      return Math.ceil(Math.max(0, Math.min(1, p)) * steps)
    }

    const stopWalker = () => {
      clearInterval(walker)
      walker = undefined
    }

    const startWalker = () => {
      if (walker) return
      walker = setInterval(() => {
        if (litRef.current >= steps) return stopWalker()
        // Una columna por paso, y solo hasta donde llegó el objetivo.
        if (litRef.current < target) setLit((n) => Math.min(steps, n + 1))
      }, STEP_MS)
    }

    const armIdle = () => {
      clearTimeout(idle)
      idle = setTimeout(() => {
        target = steps
      }, IDLE_MS)
    }

    const onScroll = () => {
      if (!visible) return
      const t = fromScroll()
      // El objetivo es monótono: scrollear para arriba no vuelve a apagar nada.
      target = Math.max(target, t)
      // Con pin, el scroll manda directo y sin techo de tiempo. El techo existe
      // para el caso de llegar de un salto, y el pin lo vuelve imposible: no se
      // puede pasar de largo sin recorrer el tramo fijado. Dejarlo puesto hacía
      // que el encendido fuera más lento que la mano, y la sección se soltaba
      // con columnas todavía apagadas.
      if (pinRun()) setLit((n) => Math.max(n, t))
      armIdle()
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (visible) {
          onScroll()
          armIdle()
          startWalker()
        } else {
          clearTimeout(idle)
        }
      },
      { threshold: 0.2 },
    )

    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      clearTimeout(idle)
      stopWalker()
    }
  }, [armed, steps, start])

  /**
   * Soltar el pin cuando el barrido terminó.
   *
   * El alto extra del pin hace falta para retener la sección la primera vez,
   * pero si se queda puesto, cada vez que se vuelve a pasar por la zona hay que
   * recorrer una pantalla de más con las columnas ya prendidas, y se siente
   * como que la página se traba.
   *
   * Va imperativo y no por estado porque hay que medir ANTES y DESPUÉS del
   * cambio en el mismo cuadro para compensar el scroll; con estado, React
   * agrupa el render y esa medición ya no es posible.
   *
   * Y se suelta solo con el pin fuera de pantalla: encogerlo mientras se lo
   * mira movería el contenido de golpe.
   */
  useEffect(() => {
    if (!armed || lit < steps) return
    const pin = wrap.current?.closest<HTMLElement>('.matrix-pin')
    if (!pin || pin.classList.contains('matrix-pin-done')) return

    const release = () => {
      const r = pin.getBoundingClientRect()
      if (r.bottom >= 0 && r.top <= window.innerHeight) return

      // Se compensa contra el elemento que SIGUE al pin, no contra el pin: el
      // bloque interno es sticky, así que al soltarlo la sección se reubica
      // dentro del pin además de que el pin se encoge, y esas dos cosas no se
      // cancelan (medido: un salto de 431px). Lo que importa es que no se mueva
      // lo que el usuario está mirando, y eso es lo que viene después.
      const ref = pin.nextElementSibling as HTMLElement | null
      const before = ref?.getBoundingClientRect().top ?? null

      pin.classList.add('matrix-pin-done')

      if (ref && before !== null) {
        const delta = ref.getBoundingClientRect().top - before
        if (delta) window.scrollBy(0, delta)
      }
      window.removeEventListener('scroll', release)
    }

    window.addEventListener('scroll', release, { passive: true })
    release()
    return () => window.removeEventListener('scroll', release)
  }, [armed, lit, steps])

  const rank = (c: number) => order.indexOf(c)
  /** Atenuar solo cuando de verdad estamos animando. */
  const off = (c: number) => armed && c !== hl && rank(c) >= lit
  /** La columna que ACABA de prenderse: la clase se agrega una sola vez, cuando
   *  el barrido llega, y eso es lo que dispara el destello. */
  const igniting = (c: number) => armed && lit > 0 && rank(c) === lit - 1

  const n = columns.length
  // Ancho mínimo de la tabla según cuántas columnas tiene. En el teléfono las
  // columnas van en anchos fijos (etiqueta 132px, celda 124px, más el espaciado
  // entre rectángulos); en escritorio, un piso que deja respirar a cada una.
  // Un mínimo fijo para cinco columnas estiraba una tabla de tres al doble de
  // lo necesario y el deslizamiento se hacía eterno.
  const minSm = 132 + n * 124 + (n + 2) * 8
  const minLg = 260 + n * 124

  return (
    <>
      {swipeHint && (
        <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] text-faint sm:hidden">
          {swipeHint} <span aria-hidden="true">→</span>
        </p>
      )}

      {/* El margen negativo va en el envoltorio y el padding en el contenedor de
          scroll: si el degradado no comparte ese margen, queda 16px adentro del
          borde real y el corte se ve igual. */}
      <div ref={wrap} className="relative -mx-4 sm:mx-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-10 bg-gradient-to-l from-background to-transparent sm:hidden"
        />
        {/* `relative` no es decorativo. Las celdas usan `sr-only` para el texto
            del sí/no, y `sr-only` es `position: absolute`: sin un ancestro
            posicionado, esos spans toman como bloque contenedor algo de más
            arriba, se escapan del scroll y estiran el ancho de la página
            (400px de scroll horizontal en un teléfono, medido). */}
        <div className="table-scroll relative overflow-x-auto px-4 sm:px-0">
          {/* border-spacing horizontal: con los rectángulos tocándose, los
              bordes contiguos formaban una línea doble y el conjunto se leía
              como una reja, no como tarjetas. table-fixed + colgroup: sin eso
              cada columna mide lo que mide su texto más largo y quedan de
              anchos distintos. */}
          <table
            className="matrix-table w-full table-fixed border-separate border-spacing-x-2 border-spacing-y-0 text-left"
            style={{ ['--matrix-min-sm' as string]: `${minSm}px`, ['--matrix-min' as string]: `${minLg}px` }}
          >
            <caption className="sr-only">{caption}</caption>
            {/* Los anchos de escritorio van como variables y no como `width`
                directo: un width inline le gana a cualquier media query, y en
                el teléfono estas columnas necesitan otros anchos (zm.css). */}
            <colgroup>
              <col className="col-label" style={{ ['--col-label-w-desktop' as string]: '29%' }} />
              {columns.map((c, i) => (
                <col
                  key={`${c.name}-${i}`}
                  className="col-cell"
                  style={{ ['--col-cell-w-desktop' as string]: `${71 / n}%` }}
                />
              ))}
            </colgroup>
            <thead>
              <tr>
                {/* La esquina va fija igual que el resto de la columna: si no,
                    queda un hueco por el que pasa el contenido al deslizar. */}
                <td className="sticky left-0 z-20 bg-background pb-3 shadow-[8px_0_0_var(--bg)]" />
                {columns.map((c, i) => (
                  <th key={`${c.name}-${i}`} scope="col" className="px-2 pb-3 text-center align-bottom">
                    {/* min-h con items-end: un nombre que pasa a dos renglones
                        quedaba más arriba que los demás. Reservando el alto de
                        dos líneas, todos apoyan en la misma base, en cualquier
                        largo y cualquier idioma. */}
                    <span
                      className={`flex min-h-[2.9em] items-end justify-center text-center font-mono font-bold uppercase leading-tight transition-colors duration-500 ${
                        c.highlight ? 'text-[12px] tracking-[0.12em]' : 'text-[11px] tracking-[0.1em]'
                      } ${off(i) ? 'text-faint' : TONE[tones[i]].text}`}
                    >
                      {c.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => {
                const first = r === 0
                const last = r === rows.length - 1
                return (
                  <tr key={`${row.criterion}-${r}`}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-t border-line bg-background py-4 pr-5 align-middle text-[13px] font-medium leading-snug text-heading shadow-[8px_0_0_var(--bg)]"
                    >
                      {row.criterion}
                    </th>
                    {columns.map((col, c) => {
                      const t = TONE[tones[c]]
                      const dim = off(c)
                      const line = dim ? 'transparent' : `rgba(${t.rgb}, ${t.line})`
                      return (
                        // Cada columna es un rectángulo con su color, dibujado
                        // con los bordes de sus propias celdas y no con una caja
                        // aparte: así acompaña al scroll horizontal sin
                        // desfasarse ni un píxel.
                        <td
                          key={`${col.name}-${c}`}
                          className={[
                            'border-x border-t px-2 py-4 text-center align-middle transition-colors duration-500',
                            first ? 'rounded-t-xl' : '',
                            last ? 'rounded-b-xl border-b' : '',
                            igniting(c) ? 'matrix-ignite' : '',
                          ].join(' ')}
                          style={{
                            ['--ignite' as string]: t.rgb,
                            borderLeftColor: line,
                            borderRightColor: line,
                            // La primera y la última fila cierran el rectángulo;
                            // las del medio llevan la línea que separa filas.
                            borderTopColor: first ? line : ROW_LINE,
                            ...(last ? { borderBottomColor: line } : {}),
                            backgroundColor: dim ? 'transparent' : `rgba(${t.rgb}, ${t.wash})`,
                          }}
                        >
                          {/* La opacidad va en el contenido y no en la celda: si
                              va en la celda, atenúa también el borde y el
                              rectángulo nunca llega a leerse en su color. */}
                          <span
                            className={`inline-block transition-opacity duration-500 ${
                              dim ? 'opacity-0' : 'opacity-100'
                            }`}
                          >
                            <Verdict value={row.cells[c] ?? false} featured={!!col.highlight} labels={labels} />
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
