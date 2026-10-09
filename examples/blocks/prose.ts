import type { ProseBlock } from '@/config/blocks/prose'
import type { I18n } from '@/config/types'

export const meta = {
  type: 'prose',
  name: { es: 'Texto largo', en: 'Long text' },
  when: {
    es: 'Páginas de lectura de corrido: privacidad, términos, una página institucional.',
    en: 'Pages meant to be read top to bottom: privacy, terms, an institutional page.',
  },
  origin: 'Template',
}

export const examples: I18n<ProseBlock[]> = {
  es: [
    {
      type: 'prose',
      id: 'prose',
      heading: { before: 'Cómo tratamos ', highlight: 'los datos de tu planta', after: '' },
      updated: 'Actualizado el 9 de octubre de 2026',
      body: `Los datos que capturamos en tu planta son tuyos. Este texto explica qué guardamos, dónde y por cuánto tiempo.

## Qué datos guardamos

- Ciclos, paradas y rechazos de cada máquina conectada.
- Las causas que cargan los operarios en las terminales.
- Órdenes de producción y consumos que leemos del ERP.

## Dónde y por cuánto tiempo

Los datos se guardan cifrados mientras dure el servicio y 90 días después, para que puedas exportarlos. Pasado ese plazo se borran.`,
    },
  ],
  en: [
    {
      type: 'prose',
      id: 'prose',
      heading: { before: 'How we handle ', highlight: 'your plant data', after: '' },
      updated: 'Updated on October 9, 2026',
      body: `The data we capture in your plant is yours. This page explains what we store, where and for how long.

## What we store

- Cycles, downtime and rejects for each connected machine.
- The causes operators log on the floor terminals.
- Production orders and consumption we read from the ERP.

## Where and for how long

Data is stored encrypted for as long as the service runs and 90 days after, so you can export it. After that it is deleted.`,
    },
  ],
}
