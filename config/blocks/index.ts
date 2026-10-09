// config/blocks/index.ts
// La unión de todos los bloques. Un bloque nuevo se suma en tres lugares:
//  1. su tipo, en un archivo de esta carpeta
//  2. acá, en la unión
//  3. su componente, en components/blocks/registry.tsx
// TypeScript marca el registro si falta el paso 3.
//
// El orden de la unión es el orden aproximado en que aparecen en una landing
// (y el del catálogo), no un orden obligatorio.

import type { BeforeAfterBlock } from './before-after'
import type { CasesBlock } from './cases'
import type { CatalogBlock } from './catalog'
import type { ChannelsBlock } from './channels'
import type { ClientsBlock } from './clients'
import type { ComparisonMatrixBlock } from './comparison-matrix'
import type { ContactBlock } from './contact'
import type { CostComparisonBlock } from './cost-comparison'
import type { CriteriaBlock } from './criteria'
import type { CtaBandBlock } from './cta-band'
import type { DifferentialsBlock } from './differentials'
import type { FaqBlock } from './faq'
import type { FeatureStackBlock } from './feature-stack'
import type { FinalCtaBlock } from './final-cta'
import type { GuaranteeBlock } from './guarantee'
import type { HeroBlock } from './hero'
import type { LimitsBlock } from './limits'
import type { LogosBlock } from './logos'
import type { MediaBlock } from './media'
import type { OfficesBlock } from './offices'
import type { PricingBlock } from './pricing'
import type { ProblemBlock } from './problem'
import type { ProseBlock } from './prose'
import type { ProcessBlock } from './process'
import type { ServicesBlock } from './services'
import type { SolutionBlock } from './solution'
import type { StatsBlock } from './stats'
import type { TeamBlock } from './team'
import type { TestimonialsBlock } from './testimonials'
import type { UseCasesBlock } from './use-cases'
import type { VideosBlock } from './videos'

export type {
  BeforeAfterBlock,
  CasesBlock,
  CatalogBlock,
  ChannelsBlock,
  ClientsBlock,
  ComparisonMatrixBlock,
  ContactBlock,
  CostComparisonBlock,
  CriteriaBlock,
  CtaBandBlock,
  DifferentialsBlock,
  FaqBlock,
  FeatureStackBlock,
  FinalCtaBlock,
  GuaranteeBlock,
  HeroBlock,
  LimitsBlock,
  LogosBlock,
  MediaBlock,
  OfficesBlock,
  PricingBlock,
  ProblemBlock,
  ProseBlock,
  ProcessBlock,
  ServicesBlock,
  SolutionBlock,
  StatsBlock,
  TeamBlock,
  TestimonialsBlock,
  UseCasesBlock,
  VideosBlock,
}

export type Block =
  | HeroBlock
  | LogosBlock
  | ProblemBlock
  | DifferentialsBlock
  | SolutionBlock
  | ServicesBlock
  | ProcessBlock
  | FeatureStackBlock
  | MediaBlock
  | CriteriaBlock
  | StatsBlock
  | UseCasesBlock
  | BeforeAfterBlock
  | ComparisonMatrixBlock
  | CostComparisonBlock
  | PricingBlock
  | GuaranteeBlock
  | LimitsBlock
  | CasesBlock
  | ClientsBlock
  | TestimonialsBlock
  | VideosBlock
  | CatalogBlock
  | ChannelsBlock
  | TeamBlock
  | OfficesBlock
  | ContactBlock
  | CtaBandBlock
  | FaqBlock
  | ProseBlock
  | FinalCtaBlock

export type BlockType = Block['type']

/** Un bloque de un tipo dado. */
export type BlockOf<T extends BlockType> = Extract<Block, { type: T }>
