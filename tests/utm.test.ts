// UTM de campañas: se agregan solo donde corresponde y nunca pisan lo que ya está.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolveTracking, withUtm } from '../lib/cta.ts'

const utm = { source: 'newsletter', medium: 'email', campaign: 'octubre' }

test('agrega los UTM a una URL externa', () => {
  const u = new URL(withUtm('https://app.example.com/signup', utm))
  assert.equal(u.searchParams.get('utm_source'), 'newsletter')
  assert.equal(u.searchParams.get('utm_campaign'), 'octubre')
})

test('no pisa un UTM que ya venía en la URL', () => {
  const u = new URL(withUtm('https://app.example.com/?utm_source=linkedin', utm))
  assert.equal(u.searchParams.get('utm_source'), 'linkedin')
})

test('no toca anclas ni rutas internas', () => {
  assert.equal(withUtm('#precios', utm), '#precios')
  assert.equal(withUtm('/contacto', utm), '/contacto')
})

test('resolveTracking solo cambia los CTA con track: true', () => {
  const blocks = [
    { cta: { label: 'A', href: 'https://x.com', track: true } },
    { cta: { label: 'B', href: 'https://y.com' } },
  ]
  const out = resolveTracking(blocks, utm)
  assert.match(out[0].cta.href, /utm_source=newsletter/)
  assert.equal(out[1].cta.href, 'https://y.com')
})
