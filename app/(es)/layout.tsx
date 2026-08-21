// app/(es)/layout.tsx — root layout del segundo idioma, bajo prefijo /es.
// Si el sitio es de un solo idioma, este grupo de rutas se borra completo.
// Ver README, sección "Reducir el sitio a un idioma".

import type { Metadata } from 'next'
import { BaseHtml } from '@/components/layout/BaseHtml'
import { homeMetadata } from '@/lib/seo'

export const metadata: Metadata = homeMetadata('es')

export default function EsLayout({ children }: { children: React.ReactNode }) {
  return <BaseHtml lang="es">{children}</BaseHtml>
}
