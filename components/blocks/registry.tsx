// components/blocks/registry.tsx
// De `type` a componente. Es el único lugar que conoce todos los bloques.
//
// El tipo del registro obliga a que cada `type` de config/blocks tenga su
// componente: si se agrega un bloque a la unión y no acá, no compila.
//
// Todos los bloques reciben el mismo par de props: `block` (su contenido, ya
// con los UTM resueltos) y `lang` (para los textos de interfaz de ui.config).

import type { ComponentType } from 'react'
import { BeforeAfter } from '@/components/blocks/BeforeAfter'
import { Cases } from '@/components/blocks/Cases'
import { Catalog } from '@/components/blocks/Catalog'
import { Channels } from '@/components/blocks/Channels'
import { Clients } from '@/components/blocks/Clients'
import { ComparisonMatrix } from '@/components/blocks/ComparisonMatrix'
import { Contact } from '@/components/blocks/Contact'
import { CostComparison } from '@/components/blocks/CostComparison'
import { Criteria } from '@/components/blocks/Criteria'
import { CtaBand } from '@/components/blocks/CtaBand'
import { Differentials } from '@/components/blocks/Differentials'
import { Faq } from '@/components/blocks/Faq'
import { FeatureStack } from '@/components/blocks/FeatureStack'
import { FinalCta } from '@/components/blocks/FinalCta'
import { Guarantee } from '@/components/blocks/Guarantee'
import { Hero } from '@/components/blocks/Hero'
import { Limits } from '@/components/blocks/Limits'
import { Logos } from '@/components/blocks/Logos'
import { Media } from '@/components/blocks/Media'
import { Offices } from '@/components/blocks/Offices'
import { Pricing } from '@/components/blocks/Pricing'
import { Problem } from '@/components/blocks/Problem'
import { Prose } from '@/components/blocks/Prose'
import { Process } from '@/components/blocks/Process'
import { Services } from '@/components/blocks/Services'
import { Solution } from '@/components/blocks/Solution'
import { Stats } from '@/components/blocks/Stats'
import { Team } from '@/components/blocks/Team'
import { Testimonials } from '@/components/blocks/Testimonials'
import { UseCases } from '@/components/blocks/UseCases'
import { Videos } from '@/components/blocks/Videos'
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
  process: Process,
  featureStack: FeatureStack,
  media: Media,
  criteria: Criteria,
  stats: Stats,
  useCases: UseCases,
  beforeAfter: BeforeAfter,
  comparisonMatrix: ComparisonMatrix,
  costComparison: CostComparison,
  pricing: Pricing,
  guarantee: Guarantee,
  limits: Limits,
  cases: Cases,
  clients: Clients,
  testimonials: Testimonials,
  videos: Videos,
  catalog: Catalog,
  channels: Channels,
  team: Team,
  offices: Offices,
  contact: Contact,
  ctaBand: CtaBand,
  faq: Faq,
  prose: Prose,
  finalCta: FinalCta,
}

export function RenderBlock({ block, lang }: { block: Block; lang: Lang }) {
  const Component = REGISTRY[block.type] as ComponentType<{ block: Block; lang: Lang }>
  return <Component block={block} lang={lang} />
}
