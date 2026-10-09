'use client'
// components/ui/MotionWrapper.tsx
// Entrada al hacer scroll. Envuelve cualquier bloque y aparece cuando entra en
// viewport. Es EL primitivo de animación de entrada del sitio: dos sistemas
// conviviendo terminan con dos velocidades distintas y se nota.
//
// `once: true` a propósito: una animación que se repite cada vez que el usuario
// sube y baja pasa de detalle agradable a molestia en el segundo scroll.
//
// El contenido va siempre en el HTML inicial: la animación es solo opacidad,
// desplazamiento y desenfoque, así que los crawlers y los asistentes de IA, que
// no corren JavaScript, leen el texto completo.
//
// Con prefers-reduced-motion la transición dura 0: el bloque aparece sin
// desplazarse. El CSS global apaga las animaciones CSS, pero no las de
// framer-motion, que corren en JS: hay que pedirlo acá. Se sigue renderizando
// el mismo motion.div en los dos casos, porque en el servidor no se sabe la
// preferencia y cambiar de elemento al hidratar da un mismatch.

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

const OFFSET: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 24 },
  down: { x: 0, y: -24 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
  none: { x: 0, y: 0 },
}

export function MotionWrapper({
  children,
  direction = 'up',
  delay = 0,
  className,
  blur = false,
}: {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
  /**
   * Revelado con desenfoque: el bloque entra saliendo de foco. Es un segundo
   * registro, más lento y más notorio, para cuando la entrada es parte del
   * argumento (los planes de precios, por ejemplo). Usarlo poco.
   */
  blur?: boolean
}) {
  const reduce = useReducedMotion()
  const from = OFFSET[direction]
  return (
    <motion.div
      initial={{ opacity: 0, ...from, ...(blur ? { filter: 'blur(10px)' } : {}) }}
      whileInView={{ opacity: 1, x: 0, y: 0, ...(blur ? { filter: 'blur(0px)' } : {}) }}
      viewport={{ once: true, margin: '-80px' }}
      transition={reduce ? { duration: 0 } : { duration: blur ? 0.7 : 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
