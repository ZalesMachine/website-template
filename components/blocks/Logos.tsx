// components/blocks/Logos.tsx
// Logos de clientes, integraciones o respaldos, apenas debajo del hero.
//
// Va arriba porque es la respuesta más rápida a la pregunta que se hace todo
// visitante nuevo: "¿esto es serio?". Un logo reconocible responde eso en menos
// tiempo que tres párrafos. Sin logos que mostrar, el bloque se saca de la
// página: rellenarlo con "logo placeholder" destruye justo la credibilidad que
// venía a construir.
//
// Tres formas (ver `variant` en config/blocks/logos.ts):
//  · marquee  → un cliente. Carrusel infinito a todo el ancho, dos filas en
//               sentidos opuestos.
//  · grid     → Tarjetas quietas por fila, para integraciones.
//  · checker  → un cliente. Tablero con marco y cruces, para pocos logos grandes.
//
// Logos en gris y a color al pasar el mouse en las tres (ver LogoMark): así un
// logo pensado para fondo blanco no grita en modo oscuro.

import { LogoMark } from '@/components/ui/LogoMark'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { PlusMark } from '@/components/ui/PlusMark'
import { CONTAINER } from '@/components/ui/Section'
import type { LogosBlock } from '@/config/blocks/logos'
import type { Lang, Logo } from '@/config/types'

/** Ancho de la celda de cada logo en desktop, en px. Tiene que coincidir con
 *  `md:w-[200px]` de abajo: es la base del cálculo de repeticiones. */
const CELL = 200

/** Ancho mínimo de MEDIO track, en px. Cubre pantallas ultrawide con margen;
 *  pasarse solo cuesta unos nodos repetidos. */
const MIN_HALF = 2600

/** Segundos por logo. La duración escala con el largo del track para que la
 *  velocidad sea la misma con cuatro logos o con cuarenta. */
const SECONDS_PER_CELL = 3

/** Una fila de logos en carrusel infinito. */
function MarqueeRow({ logos, label, reverse = false }: { logos: Logo[]; label?: string; reverse?: boolean }) {
  // La animación desplaza el track un -50%, así que MEDIO track tiene que ser
  // más ancho que la pantalla o queda un hueco al final del ciclo. El template
  // viejo duplicaba una sola vez: con seis logos, medio track medía 1200px y en
  // una pantalla de 1920 se veía el vacío. Se repite lo que haga falta.
  const reps = Math.max(1, Math.ceil(MIN_HALF / Math.max(1, logos.length * CELL)))
  const half = Array.from({ length: reps }, () => logos).flat()
  const track = [...half, ...half]

  return (
    <div>
      {label && (
        <p className="mb-4 px-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          {label}
        </p>
      )}
      {/* En mobile se puede arrastrar además de animarse: en una pantalla
          angosta, esperar a que un logo pase es fricción. */}
      <div className="marquee logos-marquee">
        <div
          className={`flex w-max items-center ${reverse ? 'marquee-track-reverse' : 'marquee-track'}`}
          style={{ ['--marquee-duration' as string]: `${half.length * SECONDS_PER_CELL}s` }}
        >
          {track.map((logo, i) => (
            // Caja de tamaño fijo con object-contain: sin esto, un logo muy
            // apaisado (9:1) sale tres veces más ancho que el resto y
            // desbalancea la fila entera.
            <span
              key={`${logo.name}-${i}`}
              // Solo la primera pasada cuenta para accesibilidad. El resto se
              // marca para que el CSS las oculte con movimiento reducido, donde
              // no hay loop que tapar y quedarían como duplicados a la vista.
              data-clone={i >= logos.length || undefined}
              className="group/logo flex h-20 w-[164px] shrink-0 items-center justify-center px-5 md:w-[200px]"
            >
              <LogoMark
                logo={logo}
                decorative={i >= logos.length}
                imgClassName="max-h-11 w-auto max-w-full"
                textClassName="text-base"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Una fila de tarjetas quietas. */
function GridRow({ logos, label }: { logos: Logo[]; label?: string }) {
  return (
    <div>
      {label && (
        <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
          {label}
        </p>
      )}
      <ul className="flex flex-wrap items-center justify-center gap-3">
        {logos.map((logo) => (
          <li
            key={logo.name}
            // Cada logo en su tarjeta: los archivos de marcas ajenas suelen
            // venir con fondo opaco, y una tarjeta es la forma honesta de
            // mostrarlos. Recortarles el fondo a quince logos deja bordes sucios.
            className="group/logo flex h-16 w-[132px] min-w-0 items-center justify-center rounded-xl border border-line bg-surface px-3 transition-[border-color,box-shadow] hover:border-line-strong hover:shadow-card"
          >
            <LogoMark logo={logo} imgClassName="max-h-9 w-auto max-w-full" textClassName="text-[13px]" />
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Tablero de ajedrez con cruces.
 *
 * El tablero y las cruces los resuelve el CSS (app/styles/logos-cases.css),
 * no el componente. El original de un cliente calculaba tinte, bordes y cruces para
 * cuatro columnas en JS, y en un teléfono, que muestra dos, el patrón salía
 * corrido: dos celdas teñidas pegadas y cruces en medio de una celda. Con
 * nth-child por breakpoint, cada ancho calcula el suyo.
 *
 * Las líneas internas son el `gap-px` dejando ver el fondo de la grilla, así
 * que no hace falta saber qué celda es la última de su fila.
 */
function Checker({ logos }: { logos: Logo[] }) {
  // Se completa a múltiplo de 4, que cierra la última fila en dos columnas y
  // en cuatro. Una celda vacía con el fondo del tablero se lee como parte del
  // patrón; una fila cortada a la mitad se lee como un error.
  const cells = Math.ceil(logos.length / 4) * 4

  return (
    <div className="border border-line">
      <ul className="logo-checker grid grid-cols-2 gap-px bg-line md:grid-cols-4">
        {Array.from({ length: cells }, (_, i) => {
          const logo = logos[i]
          return (
            <li
              key={logo ? logo.name : `empty-${i}`}
              aria-hidden={logo ? undefined : true}
              className="group/logo relative flex min-h-[104px] min-w-0 items-center justify-center px-4 py-8 md:px-8"
            >
              {logo && (
                <LogoMark logo={logo} imgClassName="max-h-9 w-auto max-w-[150px]" textClassName="text-base" />
              )}
              <PlusMark at="br" className="checker-cross text-primary/40" />
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Logos({ block }: { block: LogosBlock; lang: Lang }) {
  const variant = block.variant ?? 'marquee'
  const [labelA, labelB] = block.rowLabels ?? []
  const second = variant !== 'checker' && block.logosSecondary?.length ? block.logosSecondary : undefined

  const header = (
    <MotionWrapper direction="none">
      {/* El título entre dos filetes: la frase es el argumento de la sección,
          y suelta en gris chico se leía como un pie de foto. */}
      <div className="flex items-center gap-4 md:gap-6">
        <span aria-hidden="true" className="h-px min-w-[1.5rem] flex-1 bg-line" />
        <h2 className="min-w-0 max-w-lg text-center text-base font-semibold text-heading [text-wrap:balance] md:text-lg">
          {block.heading}
        </h2>
        <span aria-hidden="true" className="h-px min-w-[1.5rem] flex-1 bg-line" />
      </div>
      {block.stat && <p className="mt-3 text-center font-mono text-[12px] text-primary-strong">{block.stat}</p>}
    </MotionWrapper>
  )

  if (variant === 'marquee') {
    return (
      <section id={block.id ?? 'logos'} className="border-y border-line py-10 md:py-14">
        <div className={`${CONTAINER} mb-8 md:mb-10`}>{header}</div>
        {/* Fuera del contenedor: un carrusel que arranca y termina con margen
            se lee como una lista que se cortó. No hay riesgo de scroll
            horizontal: globals.css pone overflow-x: clip en html y body, y
            cada fila tiene su propio contenedor con overflow. */}
        <div className="flex flex-col gap-8 md:gap-10">
          <MarqueeRow logos={block.logos} label={second ? labelA : undefined} />
          {/* Sentido contrario: en la misma dirección dos filas se leen como un
              bloque único que se desliza; cruzadas, como dos conjuntos. */}
          {second && <MarqueeRow logos={second} label={labelB} reverse />}
        </div>
      </section>
    )
  }

  return (
    <section id={block.id ?? 'logos'} className="py-10 md:py-16">
      <div className={CONTAINER}>
        <div className="mb-8 md:mb-10">{header}</div>
        <MotionWrapper direction="up">
          {variant === 'grid' ? (
            <div className="flex flex-col gap-9">
              <GridRow logos={block.logos} label={second ? labelA : undefined} />
              {second && <GridRow logos={second} label={labelB} />}
            </div>
          ) : (
            <Checker logos={block.logos} />
          )}
        </MotionWrapper>
      </div>
    </section>
  )
}
