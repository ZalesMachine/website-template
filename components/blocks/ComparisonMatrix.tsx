// components/blocks/ComparisonMatrix.tsx
// La matriz de alternativas: tu oferta contra las otras formas de resolver lo
// mismo, criterio por criterio.
//
// Existe porque el comprador ya está comparando, con o sin tu ayuda. Si la
// página no le da la tabla, la arma él con lo que se acuerda, y en esa tabla
// mental tu oferta compite contra la versión idealizada de cada alternativa.
// Dársela hecha, con concesiones honestas, es elegir el terreno de la
// comparación.
//
// Cuatro decisiones que importan:
//
// 1. Es un <table> de verdad, con th[scope]. Es una tabla de datos y no una
//    grilla decorativa: con divs, un lector de pantalla lee cuarenta celdas
//    sueltas sin saber a qué criterio ni a qué columna pertenece cada una.
//
// 2. La tabla vive en ComparisonMatrixTable, que es cliente: el barrido que va
//    prendiendo una columna por vez necesita scroll, temporizador y estado. El
//    encabezado y el copy se quedan en el servidor.
//
// 3. La primera columna queda fija y las de valores se deslizan. Cinco
//    columnas no entran en un teléfono, y cuando no hay ancho el texto se
//    rompe. Así el criterio siempre se ve, y la columna destacada va
//    inmediatamente al lado: lo primero que aparece es la comparación que
//    importa.
//
// 4. Las otras columnas tienen tildes. Una matriz donde una columna gana todo
//    se lee como panfleto y le baja credibilidad al resto de la página; las
//    concesiones son las que hacen creíbles las diferencias reales.
//
// El pin (la sección se queda quieta mientras se prenden las columnas) es CSS
// puro: un contenedor alto con el contenido en sticky, no scroll bloqueado por
// JS. El por qué está en app/styles/zm.css.
//
// Sin aura de sección a propósito: la columna fija lleva el color de fondo
// liso para tapar lo que pasa por debajo al deslizar, y sobre un aura se vería
// como una franja más oscura.

import { ComparisonMatrixTable } from '@/components/blocks/ComparisonMatrixTable'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader, headingText } from '@/components/ui/Section'
import type { ComparisonMatrixBlock } from '@/config/blocks/comparison-matrix'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

export function ComparisonMatrix({ block, lang }: { block: ComparisonMatrixBlock; lang: Lang }) {
  const t = ui(lang)
  const pin = block.pin ?? block.rows.length <= 7

  return (
    <div className={pin ? 'matrix-pin' : undefined}>
      <div className={pin ? 'matrix-pin-inner' : undefined}>
        <Section id={block.id ?? 'comparison'} aura="none" className="w-full">
          <SectionHeader
            eyebrow={block.eyebrow}
            heading={block.heading}
            lede={block.lede}
            accent="tertiary"
          />

          <MotionWrapper direction="none" delay={0.1}>
            <ComparisonMatrixTable
              columns={block.columns}
              rows={block.rows}
              caption={headingText(block.heading)}
              swipeHint={block.swipeHint}
              labels={{ yes: t.yes, no: t.no, partial: t.partial }}
            />
          </MotionWrapper>

          {block.note && <p className="mt-4 font-mono text-[11px] text-faint">{block.note}</p>}
        </Section>
      </div>
    </div>
  )
}
