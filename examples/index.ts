// examples/index.ts
// Los ejemplos de cada bloque, en el orden del catálogo. Alimenta /catalogo.
// Un bloque nuevo: crear examples/blocks/<nombre>.ts y sumarlo acá.

import type { Block, I18n } from '@/config/types'
import * as exHero from './blocks/hero'
import * as exLogos from './blocks/logos'
import * as exProblem from './blocks/problem'
import * as exDifferentials from './blocks/differentials'
import * as exSolution from './blocks/solution'
import * as exServices from './blocks/services'
import * as exProcess from './blocks/process'
import * as exFeatureStack from './blocks/feature-stack'
import * as exMedia from './blocks/media'
import * as exCriteria from './blocks/criteria'
import * as exStats from './blocks/stats'
import * as exUseCases from './blocks/use-cases'
import * as exBeforeAfter from './blocks/before-after'
import * as exComparisonMatrix from './blocks/comparison-matrix'
import * as exCostComparison from './blocks/cost-comparison'
import * as exPricing from './blocks/pricing'
import * as exGuarantee from './blocks/guarantee'
import * as exLimits from './blocks/limits'
import * as exCases from './blocks/cases'
import * as exClients from './blocks/clients'
import * as exTestimonials from './blocks/testimonials'
import * as exVideos from './blocks/videos'
import * as exCatalog from './blocks/catalog'
import * as exChannels from './blocks/channels'
import * as exTeam from './blocks/team'
import * as exOffices from './blocks/offices'
import * as exContact from './blocks/contact'
import * as exCtaBand from './blocks/cta-band'
import * as exFaq from './blocks/faq'
import * as exProse from './blocks/prose'
import * as exFinalCta from './blocks/final-cta'

export type CatalogEntry = {
  meta: { type: string; name: I18n<string>; when: I18n<string>; origin: string }
  examples: I18n<Block[]>
}

export const catalog: CatalogEntry[] = [
  exHero,
  exLogos,
  exProblem,
  exDifferentials,
  exSolution,
  exServices,
  exProcess,
  exFeatureStack,
  exMedia,
  exCriteria,
  exStats,
  exUseCases,
  exBeforeAfter,
  exComparisonMatrix,
  exCostComparison,
  exPricing,
  exGuarantee,
  exLimits,
  exCases,
  exClients,
  exTestimonials,
  exVideos,
  exCatalog,
  exChannels,
  exTeam,
  exOffices,
  exContact,
  exCtaBand,
  exFaq,
  exProse,
  exFinalCta,
]
