// config/ui.config.ts
// Los textos de interfaz: botones, etiquetas, avisos. No son copy de venta, son
// los rótulos que necesita cualquier sitio ("Ver más", "Idioma", "Volver").
//
// Viven acá y no en los componentes por la misma regla de siempre: un
// componente con texto propio no se puede reusar en otro idioma ni en otro
// cliente sin editarlo. Un sitio puede pisar cualquiera desde `site.ui`.

import type { I18n, UiStrings } from './types'

export const uiDefaults: I18n<UiStrings> = {
  es: {
    rights: 'Todos los derechos reservados.',
    language: 'Idioma',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    home: 'Inicio',
    seeMore: 'Ver más',
    seeLess: 'Ver menos',
    popular: 'Recomendado',
    prev: 'Anterior',
    next: 'Siguiente',
    readingTime: '{n} min de lectura',
    toc: 'En este artículo',
    related: 'Seguí leyendo',
    backToBlog: 'Volver al blog',
    publishedOn: 'Publicado el',
    updatedOn: 'Actualizado el',
    by: 'Por',
    notFoundTitle: 'Esta página no existe',
    notFoundText: 'Puede que el link esté mal escrito o que la página se haya movido.',
    notFoundCta: 'Ir al inicio',
    placeholder: 'Dato sin confirmar',
    playVideo: 'Reproducir video',
    close: 'Cerrar',
    yes: 'Sí',
    no: 'No',
    partial: 'Parcial',
    breadcrumb: 'Ruta de navegación',
  },
  en: {
    rights: 'All rights reserved.',
    language: 'Language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Home',
    seeMore: 'See more',
    seeLess: 'See less',
    popular: 'Recommended',
    prev: 'Previous',
    next: 'Next',
    readingTime: '{n} min read',
    toc: 'In this article',
    related: 'Keep reading',
    backToBlog: 'Back to the blog',
    publishedOn: 'Published on',
    updatedOn: 'Updated on',
    by: 'By',
    notFoundTitle: 'This page does not exist',
    notFoundText: 'The link may be mistyped, or the page may have moved.',
    notFoundCta: 'Go home',
    placeholder: 'Unconfirmed figure',
    playVideo: 'Play video',
    close: 'Close',
    yes: 'Yes',
    no: 'No',
    partial: 'Partial',
    breadcrumb: 'Breadcrumb',
  },
}
