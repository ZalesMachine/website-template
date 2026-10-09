// Negociación de Markdown: un navegador nunca tiene que recibir Markdown, y un
// agente que lo pide tiene que recibirlo.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { prefersMarkdown } from '../lib/agentic/negotiation.ts'

test('un navegador recibe HTML', () => {
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false)
})

test('*/* no cuenta como pedir Markdown', () => {
  assert.equal(prefersMarkdown('*/*'), false)
})

test('un agente que pide Markdown lo recibe', () => {
  assert.equal(prefersMarkdown('text/markdown'), true)
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.5'), true)
})

test('HTML preferido gana sobre Markdown', () => {
  assert.equal(prefersMarkdown('text/html, text/markdown;q=0.5'), false)
})

test('q=0 es rechazo explícito', () => {
  assert.equal(prefersMarkdown('text/markdown;q=0'), false)
})

test('sin header, HTML', () => {
  assert.equal(prefersMarkdown(null), false)
})
