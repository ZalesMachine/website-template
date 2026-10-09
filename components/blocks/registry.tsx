// components/blocks/registry.tsx
// De `type` a componente. Es el único lugar que conoce todos los bloques.
//
// El tipo del registro obliga a que cada `type` de config/blocks tenga su
// componente: si se agrega un bloque a la unión y no acá, no compila.
//
// Todos los bloques reciben el mismo par de props: `block` (su contenido, ya
// con los UTM resueltos) y `lang` (para los textos de interfaz de ui.config).

import type { ComponentType } from 'react'
import { Differentials } from '@/components/blocks/Differentials'
import { Faq } from '@/components/blocks/Faq'
import { FinalCta } from '@/components/blocks/FinalCta'
import { Hero } from '@/components/blocks/Hero'
import { Logos } from '@/components/blocks/Logos'
import { Pricing } from '@/components/blocks/Pricing'
import { Problem } from '@/components/blocks/Problem'
import { Services } from '@/components/blocks/Services'
import { Solution } from '@/components/blocks/Solution'
import { Testimonials } from '@/components/blocks/Testimonials'
import type { Block, BlockOf, BlockType } from '@/config/blocks'
import type { Lang } from '@/config/types'

export type BlockProps<T extends BlockType> = { block: BlockOf<T>; lang: Lang }

const REGISTRY: { [K in BlockType]: ComponentType<BlockProps<K>> } = {
  hero: Hero,
  logos: Logos,
  problem: Problem,
  differentials: Differentials,
  solution: Solution,
  services: Services,
  pricing: Pricing,
  testimonials: Testimonials,
  faq: Faq,
  finalCta: FinalCta,
}

export function RenderBlock({ block, lang }: { block: Block; lang: Lang }) {
  const Component = REGISTRY[block.type] as ComponentType<{ block: Block; lang: Lang }>
  return <Component block={block} lang={lang} />
}
