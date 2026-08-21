// app/(en)/layout.tsx — root layout del idioma default (sin prefijo en la URL).
// Hay un root layout por idioma para que el atributo lang del <html> sea
// correcto: es lo que usan los lectores de pantalla para elegir la voz y lo que
// le confirma el idioma a Google.

import type { Metadata } from 'next'
import { BaseHtml } from '@/components/layout/BaseHtml'
import { DEFAULT_LOCALE } from '@/lib/i18n'
import { homeMetadata } from '@/lib/seo'

export const metadata: Metadata = homeMetadata(DEFAULT_LOCALE)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <BaseHtml lang={DEFAULT_LOCALE}>{children}</BaseHtml>
}
