// app/(default)/layout.tsx
// Root layout del idioma que se sirve en la raíz (el primero de site.locales).
// Hay un root layout por idioma para que el lang del <html> sea correcto.

import { BaseHtml } from '@/components/layout/BaseHtml'
import { DEFAULT_LOCALE } from '@/lib/i18n'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <BaseHtml lang={DEFAULT_LOCALE}>{children}</BaseHtml>
}
