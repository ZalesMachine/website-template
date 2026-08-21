// components/HomePage.tsx
// Arma la home en el orden que declara `sections` en site.config.ts.
//
// El orden está en la config y no acá porque el orden ES el argumento de venta,
// y cambia por cliente. Ver .claude/skills/landing-arquitectura para el
// razonamiento de por qué el default está en ese orden y cuándo conviene
// cambiarlo.
//
// Una sección cuyo contenido no está definido en el config no se renderiza, así
// que sacar una sección es borrarla del array. No hace falta tocar este archivo.

import { Differentials } from '@/components/sections/Differentials'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'
import { Hero } from '@/components/sections/Hero'
import { Logos } from '@/components/sections/Logos'
import { Pricing } from '@/components/sections/Pricing'
import { Problem } from '@/components/sections/Problem'
import { Services } from '@/components/sections/Services'
import { Solution } from '@/components/sections/Solution'
import { Testimonials } from '@/components/sections/Testimonials'
import { site } from '@/config/site.config'
import type { SectionId } from '@/config/types'
import { content, type Lang } from '@/lib/i18n'
import { jsonLdScript, organizationJsonLd } from '@/lib/seo'

export function HomePage({ lang }: { lang: Lang }) {
  const c = content(lang)

  /** Devuelve la sección si hay contenido para ella; null si no. */
  const render = (id: SectionId) => {
    switch (id) {
      case 'hero':
        return <Hero key={id} content={c.hero} />
      case 'logos':
        return c.logos ? <Logos key={id} content={c.logos} /> : null
      case 'problem':
        return c.problem ? <Problem key={id} content={c.problem} /> : null
      case 'differentials':
        return c.differentials ? <Differentials key={id} content={c.differentials} /> : null
      case 'solution':
        return c.solution ? <Solution key={id} content={c.solution} /> : null
      case 'services':
        return c.services ? <Services key={id} content={c.services} /> : null
      case 'pricing':
        return c.pricing ? <Pricing key={id} content={c.pricing} /> : null
      case 'testimonials':
        return c.testimonials ? <Testimonials key={id} content={c.testimonials} /> : null
      case 'faq':
        return c.faq ? <Faq key={id} content={c.faq} /> : null
      case 'finalCta':
        return c.finalCta ? <FinalCta key={id} content={c.finalCta} /> : null
      default:
        return null
    }
  }

  return (
    <>
      {/* SEGURIDAD: jsonLdScript escapa los `<` para que un dato del schema no
          pueda cerrar la etiqueta e inyectar JS. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd(lang)) }}
      />
      <main>{site.sections.map(render)}</main>
    </>
  )
}
