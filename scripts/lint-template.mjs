#!/usr/bin/env node
// scripts/lint-template.mjs
// Las reglas del template que TypeScript no puede ver. Corre dentro de
// `npm run check`, así que un sitio que las rompe no llega a deployarse.
//
//  1. Colores escritos a mano en componentes o CSS (hex, rgba numérico,
//     text-white y compañía). Rompen el cambio de identidad y el modo claro.
//  2. Texto escrito en un componente. Rompe el segundo idioma y el próximo
//     cliente. Se detecta texto suelto entre tags de JSX.
//  3. La raya (—) en cualquier cosa que se publique. Regla de copy.
//  4. Datos marcados `placeholder: true` en el config del sitio. Un número sin
//     confirmar no puede llegar a producción.
//  5. Restos del ejemplo (Vertio) en el sitio de un cliente.
//
// Una línea puntual se puede excluir con el comentario `lint-template-ignore`,
// y tiene que llevar al lado el porqué.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'

const errors = []

function walk(dir, exts) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f)
    if (statSync(p).isDirectory()) return walk(p, exts)
    return exts.some((e) => p.endsWith(e)) ? [p] : []
  })
}

/** Saca comentarios de JS/CSS conservando los saltos de línea (para reportar la línea correcta). */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:'"`])\/\/.*$/gm, (m, pre) => pre + ' '.repeat(m.length - pre.length))
}

function report(file, src, index, rule, match) {
  const line = src.slice(0, index).split('\n').length
  const raw = readFileSync(file, 'utf8').split('\n')[line - 1] ?? ''
  if (raw.includes('lint-template-ignore')) return
  errors.push(`${file}:${line}  ${rule}: ${match.trim().slice(0, 80)}`)
}

// 1 y 2: componentes y estilos
const COLOR = [
  [/\b(?:text|bg|border|from|to|via|fill|stroke|ring|shadow)-(?:white|black)\b/g, 'color fijo, usar un rol (text-heading, bg-surface...)'],
  [/(?<![\w&$])#[0-9a-fA-F]{6}\b|(?<![\w&$/])#[0-9a-fA-F]{3}\b(?![\w-])/g, 'color hex, usar una variable del tema'],
  [/rgba?\(\s*\d/g, 'rgba numérico, usar una variable del tema'],
]
for (const file of [...walk('components', ['.tsx', '.ts']), ...walk('app', ['.tsx', '.ts', '.css'])]) {
  const src = stripComments(readFileSync(file, 'utf8'))
  for (const [re, rule] of COLOR) for (const m of src.matchAll(re)) report(file, src, m.index, rule, m[0])
  if (file.endsWith('.tsx') && file.startsWith('components')) {
    // Texto entre > y < que empieza con una letra: "<p>Hola</p>". Ignora
    // expresiones ({...}) y lo que tiene sintaxis de código (paréntesis,
    // comillas, ?, ;), que es código entre un `/>` y el próximo tag.
    for (const m of src.matchAll(/>\s*([A-Za-zÁÉÍÓÚÑáéíóúñ¿¡][^<>{}=;()?'"`]*?)\s*</g)) {
      if (/^(return|case|default|else|export|const|let|as|extends)\b/.test(m[1])) continue
      report(file, src, m.index, 'texto en un componente, moverlo al config o a ui.config', m[1])
    }
  }
}

// 3: la raya, en todo lo que se publica
for (const file of [
  ...walk('config', ['.ts']),
  ...walk('content', ['.md']),
  ...walk('components', ['.tsx', '.ts']),
  ...walk('app', ['.tsx', '.ts', '.css']),
  ...walk('lib', ['.ts', '.tsx']),
  ...walk('examples', ['.ts']),
]) {
  const src = readFileSync(file, 'utf8')
  for (const m of src.matchAll(/—/g)) report(file, src, m.index, 'raya (—): reemplazar por coma, dos puntos o paréntesis', src.slice(m.index - 20, m.index + 20))
}

// 4 y 5: el config del sitio
const config = readFileSync('config/site.config.ts', 'utf8')
for (const m of config.matchAll(/placeholder:\s*true/g)) report('config/site.config.ts', config, m.index, 'dato sin confirmar', m[0])
const brand = config.match(/brand:\s*{[^}]*?name:\s*'([^']+)'/)?.[1]
if (brand && brand !== 'Vertio') {
  for (const file of ['config/site.config.ts', ...walk('content', ['.md'])]) {
    const src = readFileSync(file, 'utf8')
    for (const m of src.matchAll(/Vertio/g)) report(file, src, m.index, 'resto del ejemplo Vertio', src.slice(m.index - 15, m.index + 25))
  }
}

if (errors.length) {
  console.error(`\nlint-template: ${errors.length} problema(s)\n`)
  for (const e of errors) console.error('  ' + e)
  console.error('')
  process.exit(1)
}
console.log('lint-template: ok')
