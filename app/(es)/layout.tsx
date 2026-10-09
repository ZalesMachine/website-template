// app/(es)/layout.tsx
// Root layout de 'es' cuando se sirve bajo /es. Si 'es' es el idioma de la raíz
// o no está en site.locales, este grupo no genera ninguna URL.
// Para sumar un idioma: copiar esta carpeta y reemplazar 'es'.

import { BaseHtml } from '@/components/layout/BaseHtml'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <BaseHtml lang="es">{children}</BaseHtml>
}
