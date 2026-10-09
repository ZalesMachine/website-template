#!/usr/bin/env node
// scripts/indexnow.mjs
// Avisa a Bing, Yandex y Seznam (IndexNow) todas las URLs del sitemap de un
// sitio ya deployado. Correrlo después de cada deploy que agrega o cambia
// páginas o posts:
//
//   npm run indexnow -- https://www.cliente.com
//
// Google no participa de IndexNow; para Google alcanza con el sitemap en Search
// Console (ver skill seo-aeo). Bing sí, y Bing es la fuente de varios
// asistentes de IA, así que un post nuevo aparece ahí en horas y no en semanas.
//
// La key: un archivo public/<key>.txt cuyo contenido es la misma key (32
// caracteres hexa). Es lo que prueba que el sitio es tuyo. Para crearla:
//   node -e "const k=require('crypto').randomBytes(16).toString('hex');require('fs').writeFileSync('public/'+k+'.txt',k);console.log(k)"
// y deployar ANTES de correr este script.

import { readdirSync, readFileSync } from 'node:fs'

const base = (process.argv[2] ?? '').replace(/\/$/, '')
if (!/^https:\/\//.test(base)) {
  console.error('Uso: npm run indexnow -- https://www.dominio.com')
  process.exit(1)
}

const keyFile = readdirSync('public').find((f) => /^[0-9a-f]{32,128}\.txt$/.test(f))
if (!keyFile) {
  console.error('Falta la key: no hay ningún public/<hex>.txt. Ver el comentario de este script.')
  process.exit(1)
}
const key = keyFile.replace('.txt', '')
if (readFileSync(`public/${keyFile}`, 'utf8').trim() !== key) {
  console.error(`public/${keyFile} tiene que contener exactamente "${key}".`)
  process.exit(1)
}

const xml = await (await fetch(`${base}/sitemap.xml`)).text()
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (urls.length === 0) {
  console.error(`${base}/sitemap.xml no trae URLs. ¿Está deployado?`)
  process.exit(1)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(base).host, key, keyLocation: `${base}/${keyFile}`, urlList: urls }),
})

// 200 y 202 son los dos casos buenos: aceptado, y aceptado pero en cola.
if (res.status === 200 || res.status === 202) {
  console.log(`${urls.length} URLs avisadas a IndexNow (${res.status}).`)
} else {
  console.error(`IndexNow respondió ${res.status}.${res.status === 403 ? ` Revisá que ${base}/${keyFile} esté en producción.` : ''}`)
  process.exit(1)
}
