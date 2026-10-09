// app/og/[key]/route.tsx
// Sirve las imágenes de OpenGraph: /og/<idioma>--<clave>.png. Se generan todas
// en build (ver lib/og.tsx); una clave que no existe es 404.

import { ogImage, ogKeys } from '@/lib/og'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return ogKeys().map((key) => ({ key }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  return ogImage(key) ?? new Response('Not found', { status: 404 })
}
