// components/catalog/Catalog.tsx
// /catalogo: todos los bloques, con todas sus variantes, con contenido de
// ejemplo. Es noindex y está fuera del sitemap.
//
// Para qué sirve:
//  · el equipo elige bloques mirando cómo se ven, no leyendo tipos
//  · se le muestra al cliente para decidir la estructura de su sitio
//  · después de tocar el tema (colores, modo claro), se recorre esta página
//    para ver que ningún bloque quedó roto
//
// Los ejemplos viven en examples/blocks/, uno por bloque. Un bloque nuevo se
// suma a examples/index.ts y aparece acá solo.

import { RenderBlock } from '@/components/blocks/registry'
import { Shell } from '@/components/layout/Shell'
import { CONTAINER } from '@/components/ui/Section'
import { catalog } from '@/examples'
import { DEFAULT_LOCALE } from '@/lib/i18n'

export function Catalog() {
  const lang = DEFAULT_LOCALE
  return (
    <Shell lang={lang}>
      <section id="hero" className={`${CONTAINER} pb-10 pt-28 md:pt-36`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{catalog.length}</p>
        <nav className="mt-6 flex flex-wrap gap-2" aria-label="catalog">
          {catalog.map((entry) => (
            <a
              key={entry.meta.type}
              href={`#cat-${entry.meta.type}`}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-[12px] text-muted transition-colors hover:border-line-strong hover:text-heading"
            >
              {entry.meta.type}
            </a>
          ))}
        </nav>
      </section>

      {catalog.map((entry) => (
        <div key={entry.meta.type} id={`cat-${entry.meta.type}`} className="border-t border-line">
          <div className={`${CONTAINER} flex flex-wrap items-baseline justify-between gap-3 py-6`}>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-semibold text-heading">{entry.meta.name[lang]}</h2>
              <p className="mt-1 max-w-2xl text-sm text-muted">{entry.meta.when[lang]}</p>
            </div>
            <p className="font-mono text-[11px] text-faint">
              {`${entry.meta.type} · ${entry.meta.origin}`}
            </p>
          </div>
          {entry.examples[lang].map((block, i) => (
            <div key={block.id ?? i} className="relative border-t border-dashed border-line">
              <span className="absolute left-4 top-3 z-20 rounded-full border border-line bg-background px-2.5 py-1 font-mono text-[10px] text-faint">
                {block.id ?? `${entry.meta.type}-${i + 1}`}
              </span>
              <RenderBlock block={block} lang={lang} />
            </div>
          ))}
        </div>
      ))}
    </Shell>
  )
}
