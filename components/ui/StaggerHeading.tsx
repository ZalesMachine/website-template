'use client'
// components/ui/StaggerHeading.tsx
// El h1 entrando palabra por palabra (de ZalesMachine).
//
// `animate` y no `whileInView`: el hero está arriba del pliegue, así que
// esperar a que "entre en pantalla" no agrega nada y en algunos navegadores
// demora el primer cuadro.
//
// Lo que se corrigió del original: cada palabra era un inline-block separado
// con margen, sin espacios reales entre ellas. A la vista quedaba igual, pero
// el texto del h1 para Google y para un lector de pantalla era
// "Tuplantagenera": todo pegado. Acá los espacios son texto de verdad y solo
// las palabras se animan.
//
// Con movimiento reducido se dibuja quieto, igual que Heading.
//
// El texto está entero en el HTML del servidor: la animación es solo opacidad
// y desplazamiento de cada palabra, así que los crawlers leen el h1 completo.

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { SplitHeading } from '@/config/types'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

const word = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
}

/** Mismo tamaño que Heading as="h1", para que activar el stagger no mueva el layout. */
const H1 =
  'mx-auto max-w-4xl text-center font-display font-semibold tracking-tight text-heading [text-wrap:balance] text-[2rem] leading-[1.1] sm:text-5xl md:text-6xl'

type Token = { text: string; highlight: boolean; space: boolean; br?: boolean }

/** Parte el titular en palabras y espacios, marcando cuáles van destacadas. */
function tokenize(h: SplitHeading): Token[] {
  const parts: [string, boolean][] = [
    [h.before, false],
    [h.highlight, true],
    [h.after ?? '', false],
  ]
  return parts.flatMap(([text, highlight]) => [
    ...(highlight && h.breakBefore ? [{ text: '', highlight: false, space: false, br: true }] : []),
    ...text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((t) => ({ text: t, highlight, space: /^\s+$/.test(t) })),
  ])
}

export function StaggerHeading({ content, className = '' }: { content: SplitHeading; className?: string }) {
  const reduce = useReducedMotion()
  // La preferencia se aplica después de montar: el servidor no la conoce, y
  // decidir antes haría que el HTML del cliente no coincida con el del
  // servidor (error de hidratación).
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (mounted && reduce) {
    return (
      <h1 className={`${H1} ${className}`}>
        {content.before}
        {content.breakBefore && <br className="hidden md:block" />}
        <span className="gradient-text">{content.highlight}</span>
        {content.after}
      </h1>
    )
  }

  return (
    <motion.h1 className={`${H1} ${className}`} variants={container} initial="hidden" animate="visible">
      {tokenize(content).map((t, i) =>
        t.br ? (
          <br key={i} className="hidden md:block" />
        ) : t.space ? (
          t.text
        ) : (
          // El degradado va por palabra: aplicado a un span que contiene
          // inline-blocks, background-clip no los alcanza.
          <motion.span key={i} variants={word} className={`inline-block ${t.highlight ? 'gradient-text' : ''}`}>
            {t.text}
          </motion.span>
        ),
      )}
    </motion.h1>
  )
}
