// lib/scroll.ts
// Scroll suave hacia un ancla, que se vuelve a apuntar cuando llega.
//
// `element.scrollIntoView({ behavior: 'smooth' })` calcula el destino una sola
// vez, al principio. Si el alto de la página cambia mientras baja (imágenes que
// terminan de cargar sin haber reservado su espacio), el destino se corre y el
// scroll aterriza donde la sección estaba, no donde quedó.
//
// Medido en zalesmachine.com antes de este arreglo, clickeando cada item del
// nav: el ancla más alta erraba por 80px y la más baja por 3.163px. Cuanto más
// abajo el ancla, más grande el error, y la mitad del nav no llevaba a donde
// decía.
//
// El arreglo no adivina la causa (hoy son imágenes, mañana puede ser otra
// cosa): mide de nuevo cuando el scroll se frena y corrige si hace falta. Se
// planta después de unos pocos intentos, para no pelearse con la página
// delante del usuario.

/** Alto del header fijo más aire. */
const OFFSET = 88

export function scrollSuaveA(el: HTMLElement, intentos = 3): void {
  const destino = () => el.getBoundingClientRect().top + window.scrollY - OFFSET
  const sinAnimacion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const ir = (restantes: number) => {
    window.scrollTo({ top: destino(), behavior: sinAnimacion ? 'auto' : 'smooth' })
    if (restantes <= 0) return

    // Esperar a que el scroll se detenga: seis cuadros seguidos sin moverse.
    let quieto = 0
    let anterior = window.scrollY
    const vigilar = () => {
      quieto = Math.abs(window.scrollY - anterior) < 1 ? quieto + 1 : 0
      anterior = window.scrollY
      if (quieto < 6) {
        requestAnimationFrame(vigilar)
        return
      }
      if (Math.abs(destino() - window.scrollY) > 4) ir(restantes - 1)
    }
    requestAnimationFrame(vigilar)
  }

  ir(intentos)
}
