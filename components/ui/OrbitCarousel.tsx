'use client'
// components/ui/OrbitCarousel.tsx
// Los diferenciales en un anillo 3D (un cliente, adaptado del "image fan
// carousel" de 21st.dev).
//
// EL ANILLO NO LLEVA FOTOS, LLEVA LOS PROPIOS DIFERENCIALES. Un anillo de fotos
// de stock para argumentos de negocio es ruido con cara de contenido. Acá
// orbitan los iconos y el del frente se abre en la tarjeta con el argumento.
//
// Lo que se agregó o se corrigió respecto de un cliente:
//  · Pausa al pasar el mouse, al enfocar con teclado y fuera de pantalla. Un
//    carrusel que sigue girando mientras alguien lee es hostil.
//  · Con movimiento reducido no hay anillo: todas las tarjetas en grilla.
//  · El texto de TODOS los diferenciales está en el HTML, en una lista para
//    lectores de pantalla. El anillo solo muestra uno por vez, y sin esa lista
//    Google, los asistentes de IA y un lector de pantalla leían únicamente el
//    primero. El escenario visual va aria-hidden para no leerlo dos veces.
//  · Las etiquetas de las flechas salen de ui.config (prev / next).
//  · El escenario crece con la tarjeta (grilla apilada) en vez de tener un
//    alto fijo: en mobile, con un 16/7 fijo, el texto se salía por abajo.

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { DifferentialCard, type DifferentialItem } from '@/components/ui/DifferentialCard'
import { Icon } from '@/components/ui/Icon'
import { accentClass } from '@/config/theme.config'

const AUTOPLAY_MS = 5200
const SPRING = { type: 'spring', stiffness: 60, damping: 16, mass: 0.7 } as const
const RADIUS_MIN = 150
const RADIUS_MAX = 300
const RADIUS_RATIO = 0.42
const TILT_DEG = 16
const ROLES = ['primary', 'secondary', 'tertiary'] as const

export function OrbitCarousel({
  items,
  prevLabel,
  nextLabel,
}: {
  items: DifferentialItem[]
  prevLabel: string
  nextLabel: string
}) {
  const n = items.length
  const step = 360 / n
  const reduce = useReducedMotion()
  // La preferencia se aplica recién después de montar: en el servidor no se
  // conoce, y decidir antes haría que el HTML del cliente no coincida con el
  // del servidor (error de hidratación).
  const [mounted, setMounted] = useState(false)
  const still = mounted && reduce

  const hostRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState(0)
  const [radius, setRadius] = useState(230)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)

  const active = ((-Math.round(rotation / step) % n) + n) % n
  const current = items[active]

  useEffect(() => {
    setMounted(true)
    const box = boxRef.current
    const host = hostRef.current
    if (!box || !host) return
    const measure = () => setRadius(Math.max(RADIUS_MIN, Math.min(RADIUS_MAX, box.offsetWidth * RADIUS_RATIO)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false))
    io.observe(host)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (still || paused || !inView) return
    const id = setInterval(() => setRotation((r) => r - step), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [still, paused, inView, step])

  const turn = (dir: -1 | 1) => setRotation((r) => r - dir * step)

  if (still) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item, i) => (
          <DifferentialCard key={item.title} item={item} index={i} />
        ))}
      </div>
    )
  }

  return (
    <div
      ref={hostRef}
      className="select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            {item.metric && <p>{item.metric}</p>}
            <p>{item.text}</p>
          </li>
        ))}
      </ul>

      {/* Grilla apilada: el anillo y la tarjeta ocupan la misma celda, así el
          escenario mide lo que mide la tarjeta (o el mínimo del anillo). */}
      <div
        ref={boxRef}
        aria-hidden="true"
        className="mx-auto grid w-full max-w-3xl place-items-center [&>*]:col-start-1 [&>*]:row-start-1"
      >
        <div className="relative h-full min-h-[20rem] w-full" style={{ perspective: radius * 2.6 }}>
          {items.map((item, i) => {
            const angle = rotation + step * i
            const on = i === active
            return (
              // Cada insignia gira con el anillo y se contra-rota sobre su eje
              // para quedar siempre de frente.
              <motion.div
                key={item.title}
                className="absolute inset-0 flex items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: angle }}
                transition={SPRING}
              >
                <motion.div
                  className={`grid h-16 w-16 place-content-center rounded-card border bg-background shadow-card md:h-20 md:w-20 ${
                    on ? 'border-primary/40' : 'border-line'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                  animate={{ rotateY: -angle, rotateX: TILT_DEG, z: radius }}
                  transition={SPRING}
                >
                  {item.icon ? (
                    <Icon
                      name={item.icon}
                      size={26}
                      className={on ? accentClass[item.accent ?? ROLES[i % 3]].text : 'text-faint'}
                    />
                  ) : (
                    <span className={`font-mono text-sm ${on ? 'text-primary-strong' : 'text-faint'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  )}
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        <div className="relative z-10 w-full max-w-lg px-2 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -6 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <DifferentialCard item={current} index={active} featured />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <NavButton label={prevLabel} onClick={() => turn(-1)}>
          <ChevronLeft size={16} aria-hidden="true" />
        </NavButton>
        {/* Los puntos dicen cuántos hay y en cuál estás, que es justo lo que
            un carrusel esconde si no se lo muestra. */}
        <span aria-hidden="true" className="flex items-center gap-1.5">
          {items.map((item, i) => (
            <span
              key={item.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? 'w-5 bg-primary-strong' : 'w-1.5 bg-line-strong'
              }`}
            />
          ))}
        </span>
        <NavButton label={nextLabel} onClick={() => turn(1)}>
          <ChevronRight size={16} aria-hidden="true" />
        </NavButton>
      </div>
    </div>
  )
}

function NavButton({ children, label, onClick }: { children: ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-content-center rounded-full border border-line bg-background text-muted transition-colors hover:border-primary-strong hover:text-primary-strong"
    >
      {children}
    </button>
  )
}
