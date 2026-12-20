// Validate rendered HTML at the real portfolio path without a server or network.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const output = new URL('../docs/.vitepress/dist/',import.meta.url)
const base = new URL('https://netxpert.ch/rxjs-cse-glossary/')
const read = path => readFileSync(new URL(path,output),'utf8')
const catalog = JSON.parse(read('../generated/catalog.json'))
const pages = ['index','operators','statements','topics','short-forms','repositories','guide']
const html = new Map(pages.map(name=>[name+'.html',read(name+'.html')]))
const ids = new Map()
for (const [file,body] of html) {
  const anchors = [...body.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  ids.set(file,new Set(anchors))
  assert.equal(ids.get(file).size,anchors.length,'Duplicate ID in '+file)
  assert(body.includes('ChatGPT (OpenAI)') && body.includes('Hans Schenker'), 'Missing credit in '+file)
}
let links=0
for (const [file,body] of html) {
  for (const [,path] of body.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(path)) continue
    const url = new URL(path,new URL(file,base))
    assert(url.pathname.startsWith(base.pathname),'Outside base path: '+path)
    const dest = url.pathname.slice(base.pathname.length) || 'index.html'
    assert(existsSync(new URL(dest,output)),file+' → '+path)
    if (url.hash) assert(ids.get(dest)?.has(decodeURIComponent(url.hash.slice(1))),file+' → '+path)
    links++
  }
  assert(read('sitemap.xml').includes('<loc>'+new URL(file==='index.html'?'':file,base).href+'</loc>'),file)
}
for (const [section,rows] of Object.entries(catalog)) {
  const file = (section==='terms'?'index':section)+'.html'
  for (const row of rows) {
    assert(ids.get(file).has(row.id),'Missing '+row.id)
    assert(html.get(file).includes(row.url.replaceAll('&','&amp;')),'Missing source for '+row.id)
  }
}
assert.equal(read('RxJS-CSE-Glossary.html'),readFileSync(new URL('../RxJS-CSE-Glossary.html',import.meta.url),'utf8'),'Stale offline glossary')
console.log(`Checked ${pages.length} pages, ${links} internal links and assets, entry IDs, source links, credits, sitemap and offline file.`)
