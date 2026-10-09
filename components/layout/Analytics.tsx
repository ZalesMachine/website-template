// components/layout/Analytics.tsx
// Scripts de medición, desde `site.tracking`. Solo se carga lo que está
// definido: un sitio sin tracking no carga nada.
//
// Todos con strategy="afterInteractive": cargan después de que la página es
// interactiva, así no bloquean el INP. Un script de tracking que demora el
// primer click cuesta más conversiones de las que mide.

import Script from 'next/script'
import { site } from '@/config/site.config'

export function Analytics() {
  const t = site.tracking
  if (!t) return null

  return (
    <>
      {t.gtm && (
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(t.gtm)});`,
          }}
        />
      )}
      {t.ga4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${t.ga4}`} strategy="afterInteractive" />
          <Script
            id="ga4"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(t.ga4)});`,
            }}
          />
        </>
      )}
      {t.custom?.map((s) =>
        s.src ? (
          <Script key={s.id} id={s.id} src={s.src} strategy="afterInteractive" />
        ) : s.inline ? (
          <Script key={s.id} id={s.id} strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: s.inline }} />
        ) : null,
      )}
    </>
  )
}
