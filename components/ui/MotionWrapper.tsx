'use client'
// components/ui/MotionWrapper.tsx
// Entrada al hacer scroll. Envuelve cualquier bloque y aparece cuando entra en
// viewport.
//
// `once: true` a propósito: una animación que se repite cada vez que el usuario
// sube y baja pasa de detalle agradable a molestia en el segundo scroll.
//
// El contenido va siempre en el HTML inicial: la animación es solo opacidad y
// desplazamiento, así que los crawlers y los lectores de pantalla ven el texto
// completo aunque no ejecuten JS. Eso importa para SEO y para los asistentes de
// IA, que no corren JavaScript.

import { motion } from 'framer-motion'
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
}: {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
}) {
  const from = OFFSET[direction]
  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
