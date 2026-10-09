// app/(en)/layout.tsx
// Root layout de 'en' cuando se sirve bajo /en. Si 'en' es el idioma de la raíz
// o no está en site.locales, este grupo no genera ninguna URL.
// Para sumar un idioma: copiar esta carpeta y reemplazar 'en'.

import { BaseHtml } from '@/components/layout/BaseHtml'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <BaseHtml lang="en">{children}</BaseHtml>
}
