'use client'
// components/ui/ConversationDemo.tsx
// Una demo guionada del producto: entran los turnos, el producto "procesa" y
// sale lo que detectó (un cliente, generalizado: ahí era una conversación de
// tienda; acá es cualquier intercambio, con todo el texto desde el config).
//
// El argumento es el ciclo completo. Mostrar solo dos burbujas de chat dice que
// el producto "escucha" pero no qué hace con lo que escucha; la fila final de
// hallazgos es el producto.
//
// SE REPRODUCE UNA VEZ, al entrar en pantalla, y queda en el estado final. La
// primera versión de un cliente daba vueltas en bucle y estaba mal por tres motivos:
// entre ciclo y ciclo el panel quedaba en blanco y se leía como roto; el estado
// final es el más informativo y el bucle lo borraba; y un temporizador infinito
// sigue corriendo mientras el visitante lee el resto, que es batería tirada.
//
// El HTML del servidor trae el estado FINAL completo (todos los turnos y todos
// los hallazgos): es lo que leen los crawlers y quien no corre JavaScript. La
// animación arranca recién en el cliente, al entrar en pantalla. Con
// movimiento reducido se queda en ese estado final.

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Loader2, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { ConversationDemoContent } from '@/config/blocks/solution'

const TURN_MS = 900
const ANALYZE_MS = 1100
const FINDING_MS = 240

export function ConversationDemo({ content }: { content: ConversationDemoContent }) {
  const { turns } = content
  const findings = content.findings ?? []
  const pause = content.analyzingLabel ? 1 : 0
  // step: 0..turns (turnos visibles), +pause (procesando), +findings.
  const LAST = turns.length + pause + findings.length
  const reduce = useReducedMotion()
  const hostRef = useRef<HTMLDivElement>(null)
  // Arranca en el final: el HTML del servidor es el estado completo.
  const [step, setStep] = useState(LAST)
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host || reduce) return

    // Ya en el cliente, el panel se vacía y espera. Casi siempre está debajo
    // del pliegue, así que nadie ve el cambio; cuando entra en pantalla, se
    // reproduce desde el primer turno.
    setArmed(true)
    setStep(0)

    let timer: ReturnType<typeof setTimeout>
    const advance = (n: number) => {
      setStep(n)
      if (n >= LAST) return
      const next = n + 1
      const delay = next <= turns.length ? TURN_MS : pause && next === turns.length + 1 ? ANALYZE_MS : FINDING_MS
      timer = setTimeout(() => advance(next), delay)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        timer = setTimeout(() => advance(1), 300)
      },
      { threshold: 0.35 },
    )
    io.observe(host)

    return () => {
      io.disconnect()
      clearTimeout(timer)
      setStep(LAST)
    }
  }, [LAST, turns.length, pause, reduce])

  const analyzing = pause === 1 && step === turns.length + 1
  const shownFindings = Math.max(0, step - turns.length - pause)
  const animateIn = armed && !reduce

  return (
    <div
      ref={hostRef}
      className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-background shadow-card-hover"
    >
      {/* Barra de ventana: le dice al ojo "esto es una pantalla de producto"
          antes de que llegue a leer una palabra. */}
      <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
        </span>
        <p className="ml-1 min-w-0 truncate font-mono text-[11px] text-faint">{content.caption}</p>
      </div>

      <div className="flex min-h-[420px] flex-1 flex-col p-4 md:p-6">
        {/* El alto lo fija el contenedor: sin esto, el panel crece con cada
            turno y empuja toda la sección de abajo. */}
        <div className="flex flex-1 flex-col justify-end gap-3 overflow-hidden">
          {turns.map((turn, i) => (
            <AnimatePresence key={`${turn.speaker}-${i}`}>
              {step > i && (
                <motion.div
                  layout={animateIn}
                  initial={animateIn ? { opacity: 0, y: 14, scale: 0.97 } : false}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.28, ease: 'easeOut', layout: { duration: 0.24 } }}
                  className={`flex items-center gap-3 ${turn.side === 'right' ? 'flex-row-reverse' : ''}`}
                >
                  {turn.avatar && (
                    // alt vacío: el nombre de quien habla ya está escrito en
                    // el globo, así que la foto es decorativa.
                    <Image
                      src={turn.avatar}
                      alt=""
                      width={128}
                      height={128}
                      unoptimized
                      className="h-11 w-11 shrink-0 rounded-full border-2 border-background object-cover shadow-card md:h-14 md:w-14"
                    />
                  )}
                  <div
                    className={`min-w-0 max-w-[78%] rounded-card px-4 py-3 text-sm leading-relaxed ${
                      turn.side === 'right'
                        ? 'bg-primary-strong text-on-primary'
                        : 'border border-line bg-surface text-heading'
                    }`}
                  >
                    <p>{turn.text}</p>
                    <p
                      className={`mt-2 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        turn.side === 'right' ? 'text-on-primary/70' : 'text-faint'
                      }`}
                    >
                      {turn.speaker}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>

        {(findings.length > 0 || content.analyzingLabel) && (
          <div className="mt-5 border-t border-line pt-4">
            <AnimatePresence mode="wait">
              {analyzing ? (
                <motion.p
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 font-mono text-[11px] text-primary-strong"
                >
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                  {content.analyzingLabel}
                </motion.p>
              ) : (
                <motion.ul key="findings" className="flex min-h-[68px] flex-wrap content-start gap-2">
                  {findings.map((f, i) => (
                    <AnimatePresence key={f.label}>
                      {i < shownFindings && (
                        <motion.li
                          initial={animateIn ? { opacity: 0, scale: 0.9 } : false}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          // Lo que salió bien en verde de éxito y lo que se
                          // perdió en rojo: son estados, que es el único uso
                          // que el sistema les permite a esos dos colores.
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium ${
                            f.ok
                              ? 'border-success/30 bg-success/10 text-success'
                              : 'border-danger/30 bg-danger/10 text-danger'
                          }`}
                        >
                          {f.ok ? <Check size={12} aria-hidden="true" /> : <X size={12} aria-hidden="true" />}
                          {f.label}
                        </motion.li>
                      )}
                    </AnimatePresence>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
