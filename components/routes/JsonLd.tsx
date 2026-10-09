// components/routes/JsonLd.tsx
// Un <script type="application/ld+json"> por objeto.
// SEGURIDAD: jsonLdScript escapa los `<` para que un dato del schema no pueda
// cerrar la etiqueta e inyectar JS.

import { jsonLdScript } from '@/lib/seo'

export function JsonLd({ data }: { data: unknown[] }) {
  return (
    <>
      {data.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(d) }} />
      ))}
    </>
  )
}
