// config/blocks/index.ts
// La unión de todos los bloques. Un bloque nuevo se suma en tres lugares:
//  1. su tipo, en un archivo de esta carpeta
//  2. acá, en la unión
//  3. su componente, en components/blocks/registry.tsx
// TypeScript marca el registro si falta el paso 3.

import type { DifferentialsBlock } from './differentials'
import type { FaqBlock } from './faq'
import type { FinalCtaBlock } from './final-cta'
import type { HeroBlock } from './hero'
import type { LogosBlock } from './logos'
import type { PricingBlock } from './pricing'
import type { ProblemBlock } from './problem'
import type { ServicesBlock } from './services'
import type { SolutionBlock } from './solution'
import type { TestimonialsBlock } from './testimonials'

export type {
  DifferentialsBlock,
  FaqBlock,
  FinalCtaBlock,
  HeroBlock,
  LogosBlock,
  PricingBlock,
  ProblemBlock,
  ServicesBlock,
  SolutionBlock,
  TestimonialsBlock,
}

export type Block =
  | HeroBlock
  | LogosBlock
  | ProblemBlock
  | DifferentialsBlock
  | SolutionBlock
  | ServicesBlock
  | PricingBlock
  | TestimonialsBlock
  | FaqBlock
  | FinalCtaBlock

export type BlockType = Block['type']

/** Un bloque de un tipo dado. */
export type BlockOf<T extends BlockType> = Extract<Block, { type: T }>
