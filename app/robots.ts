// app/robots.ts
// Se permite todo y se apunta al sitemap.
//
// Los crawlers de IA (GPTBot, ClaudeBot, PerplexityBot y compañía) quedan
// permitidos a propósito: para un sitio de servicios, aparecer citado en una
// respuesta de IA es un canal de adquisición, no una fuga. Si un cliente
// específico quiere bloquearlos, se agregan acá con disallow.

import type { MetadataRoute } from 'next'
import { url } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: url('/sitemap.xml'),
  }
}
