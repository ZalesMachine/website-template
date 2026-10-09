// app/robots.ts
// Se permite todo y se apunta al sitemap.
//
// Los crawlers de IA (GPTBot, ClaudeBot, PerplexityBot y compañía) quedan
// permitidos a propósito: para un sitio de servicios, aparecer citado en una
// respuesta de IA es un canal de adquisición, no una fuga. Si un cliente quiere
// bloquearlos, se agregan acá con disallow.
//
// Con `site.seo.noindex` (un sitio solo de campaña) se bloquea todo.

import type { MetadataRoute } from 'next'
import { site } from '@/config/site.config'
import { CATALOG_PATH } from '@/lib/routes'
import { url } from '@/lib/seo'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (site.seo.noindex) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', `/${CATALOG_PATH}`] }],
    sitemap: url('/sitemap.xml'),
  }
}
