// Run with Node.js 22+ from any directory. No network requests or packages.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const file = name => new URL('../' + name, import.meta.url);
const read = name => readFileSync(file(name), 'utf8');
const write = (name, body) => writeFileSync(file(name), body.trimEnd() + '\n');
function tsv(name) {
  const [header, ...lines] = read('data/' + name + '.tsv').replace(/\r/g,'').split('\n');
  const fields = header.split('\t');
  // Preserve empty fields at the end of the last row.
  const rows = lines.filter(Boolean);
  return rows.map((line,i) => {
    const values = line.split('\t');
    assert.equal(values.length, fields.length, name + ' row ' + (i + 2));
    return Object.fromEntries(fields.map((k,j) => [k,values[j]]));
  });
}
const owner = 'https://github.com/hansschenker/';
const refs = JSON.parse(read('data/sources.json'));
function source(repo,location) {
  // A historical quotation can keep its exact source using Git's revision:path syntax.
  const [revision, path] = location.includes(':') ? location.split(':') : [refs[repo], location];
  assert.match(revision ?? '', /^[a-f0-9]{40}$/, location);
  assert.match(refs[repo] ?? '', /^[a-f0-9]{40}$/, repo);
  assert(path && !/[\s()]/.test(path), path);
  return owner + repo + '/blob/' + revision + '/' + path.replace(/#L(\d+)$/, '?plain=1#L$1');
}
const md = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replace(/[$|*_\[\]`~\\]/g, c => '&#' + c.charCodeAt(0) + ';');
const link = (label,url) => `[${md(label)}](${url})`;
const anchor = id => `<a name="${id}"></a>`;
const sort = (a,b) => a.localeCompare(b,'en',{numeric:true,sensitivity:'base'});
function group(rows,key,sorted=true) {
  const groups = new Map();
  for (const row of rows) {
    const k = key(row);
    if (!groups.has(k)) groups.set(k,[]);
    groups.get(k).push(row);
  }
  return sorted ? [...groups].sort(([a],[b]) => sort(a,b)) : [...groups];
}
const terms = tsv('terms').map(({path,aliases,...r}) => ({
  ...r, aliases:aliases.split(';').filter(Boolean), url:source(r.repo,path)
})).sort((a,b) => sort(a.term,b.term));
const ids = new Map(terms.map(r => [r.id,r]));
assert.equal(ids.size,terms.length,'Duplicate ID');
assert.equal(new Set(terms.map(r => r.term.toLowerCase())).size,terms.length,'Duplicate term');
for (const r of terms) {
  assert.match(r.id,/^[a-z0-9-]+$/);
  assert(r.term && r.topic && r.definition,r.id);
}
function term(id,label) {
  const row = ids.get(id);
  assert(row, 'Unknown glossary entry ' + id);
  return link(label || row.term,'GLOSSARY.md#'+id);
}
const statements = tsv('statements').map(({path,termId,...r}) => {
  assert(r.text && ['Source','Discussion'].includes(r.origin) && ids.has(termId),r.text);
  return {...r,termId,related:ids.get(termId).term,url:source(r.repo,path)};
});
const strategies = new Map(terms.filter(x=>x.topic==='Strategies').map(x=>[x.aliases[0],x]));
const proposed = terms.filter(x=>x.topic==='Proposed operator names');
const sessionUrl = n => source('rxjs-rag','docs/'+n+'.md');
const bindings = new Set();
const operators = tsv('operators').map(({operator,alias,behavior,strategy,session,aliasSession}) => {
  const names = [operator,alias].filter(Boolean);
  names.forEach(n => {assert(!bindings.has(n),n);bindings.add(n)});
  const match = strategies.get(strategy);
  assert(match,strategy);
  const labels = proposed.filter(x => x.aliases.some(name => names.includes(name)));
  const card = source('rxjs-rku','cards/'+operator+'.md');
  const reports = [session,aliasSession].filter(Boolean);
  reports.forEach(n=>assert.match(n,/^OP-\d{2}$/));
  return {
    term:operator, aliases:[alias,...labels.map(x=>x.term),...reports,'operator.'+operator].filter(Boolean),
    topic:strategy, definition:behavior, repo:'rxjs-rku',url:card,related:match.term,
    names,labels,reports,starter:!session,strategyId:match.id
  };
});
for (const r of proposed) assert(r.aliases.some(a=>bindings.has(a)),r.term);
const nav = '[Home](README.md) · [A–Z](GLOSSARY.md) · [Short forms](SHORT-FORMS.md) · [Topics](TOPICS.md) · [Operators](OPERATORS.md) · [Statements](ESSENTIAL-STATEMENTS.md) · [Repositories](SOURCES.md)';
const page = (h,intro) => `# ${h}\n\n${nav}\n\n${intro}\n\n`;
const letters = group(terms,r => /^[A-Z]/i.test(r.term) ? r.term[0].toUpperCase() : '#');
const alpha = letters.map(([l]) => l==='#' ? '[Symbols](#symbols)' : link(l,'#'+l.toLowerCase())).join(' · ');
const table = (header,rows) => [header,header.map(()=> '---'),...rows].map(row=>'| '+row.join(' | ')+' |').join('\n') + '\n\n';
let doc = page('Glossary A–Z',`Search ${terms.length} entries by name, shorthand or meaning. Each source documents the concept in this project or gives the context for a discussion label. Proposed names are tagged in the [operator index](OPERATORS.md).`) + alpha + '\n\n';
for (const [letter,list] of letters) {
  doc += '## ' + (letter==='#'?'Symbols':letter) + '\n\n';
  doc += table(['Term and lookup names','Meaning','Source'],list.map(r=>{
    const more = r.aliases.filter(x => !r.term.includes('('+x+')') && !r.term.startsWith(x+' — '));
    return [anchor(r.id)+'**'+md(r.term)+'**'+(more.length?'<br>'+more.map(md).join(' · '):''),md(r.definition),link(r.repo,r.url)];
  }));
}
write('GLOSSARY.md',doc);
function index(path,title,intro,groups,heading) {
  let body=page(title,intro);
  body+=groups.map(([key]) => link(key,'#'+key.toLowerCase().replace(/ /g,'-'))).join(' · ')+'\n\n';
  for (const [key,list] of groups) {
    body+='## '+key+'\n\n'+heading(key,list)+'\n\n';
    for(let i=0;i<list.length;i+=8) body+=list.slice(i,i+8).map(x=>term(x.id)).join(' · ')+'\n\n';
  }
  write(path,body);
}
index('TOPICS.md','Terms by topic','Choose the part of the work you are exploring. Each link opens the corresponding definition and its source.',group(terms,r=>r.topic),(_,list)=>list.length+' entries');
index('SOURCES.md','Terms by repository','Follow a term into the glossary or open the project at the revision used to compile it. The current project link follows later updates.',group(terms,r=>r.repo),(key,list)=>
  `${list.length} ${list.length===1?'entry':'entries'} · ${link('Source snapshot',owner+key+'/tree/'+refs[key])} · ${link('Current project',owner+key)}`);
const shorts = [];
for (const r of terms) {
  for (const code of r.aliases) {
    if ((/^[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*$/.test(code) && code.length>1 &&
        !r.term.endsWith('(FRP)')) || /^[A-Z]{3}\.[A-Z]\w+$/.test(code))
      shorts.push({code,id:r.id});
  }
}
const shortGroups=group(shorts,r=>r.code);
const symbols=terms.filter(r=>/RSN|Cω|OSD/.test(r.term)||['Stream cardinality','Stream of arrays','Stream of streams','Stream of tuples','Tuple of sources'].includes(r.term));
let shortPage=page('Short forms and symbols','Some labels have more than one meaning. Follow the linked term for its definition and source. The [operator index](OPERATORS.md) covers OP sessions. [Jump to notation](#notation).');
shortPage+=table(['Short form','Meaning in context'],shortGroups.map(([key,items])=>[md(key),items.map(i=>term(i.id)).join('<br>')]));
shortPage+='## Notation\n\n'+table(['Notation and lookup names','Concept'],symbols.filter(x=>x.aliases.length).map(x=>[x.aliases.map(md).join(' · '),term(x.id)]));
write('SHORT-FORMS.md',shortPage);
let opPage=page('From operator to behavior',`${bindings.size} public names map to ${operators.length} reviewed Reactive Knowledge Units for RxJS 7.8.2. Select a name to read its card or a strategy to see the shared decision. The review column links to the corresponding OP reports. The starter set included mergeMap, switchMap, concatMap and exhaustMap. Later sessions also reviewed aliases.\n\nNames sharing a row are exact aliases in the pipeable inventory. In particular, the bare combination names here refer to the pipeable exports. Project labels in the last column are search aids. Use the public names in code.`);
opPage+=table(['RxJS name and card','Behavior','Strategy','Review','Project label'],operators.map(r=>[
  r.names.map(n=>link(n,r.url)).join(' / '),md(r.definition),term(r.strategyId,r.topic),[...(r.starter ? ['Starter'] : []),...r.reports.map(n=>link(n,sessionUrl(n)))].join(' · '),r.labels.map(x=>term(x.id)).join(' · ')||'—'
]));
opPage+='## Evidence\n\n'+link('Human-readable RKU catalog',source('rxjs-rku','cards/README.md'))+' · '+link('Machine-readable records',source('rxjs-rag','knowledge/rkus.json'))+' · '+link('Session history',source('rxjs-rag','README.md'))+'\n';
write('OPERATORS.md',opPage);
const sections=group(statements,r=>r.topic,false);
let quotes=page('Essential statements',`${statements.length} statements for revisiting the ideas behind the glossary. Each statement links to a glossary term and further reading. Entries marked “Discussion” preserve the wording of our conversations. The others come from the linked project texts, with formatting normalized.`);
quotes+=sections.map(([s])=>link(s,'#'+s.toLowerCase().replace(/[,—]/g,'').replace(/ /g,'-'))).join(' · ')+'\n\n';
for (const [s,items] of sections) {
  quotes+='## '+s+'\n\n';
  for (const r of items) {
    const label=r.origin==='Discussion'?'Discussion · '+r.repo:r.repo;
    quotes+='**'+md(r.text)+'**\n\n'+term(r.termId)+' · '+link(label,r.url)+'\n\n';
  }
}
write('ESSENTIAL-STATEMENTS.md',quotes);
const data={terms,operators:operators.map(({names,labels,reports,starter,strategyId,...r})=>r),statements};
const template=read('tools/browser.html');
assert.equal(template.split('__CSE_JSON__').length,2);
write('RxJS-CSE-Glossary.html',template.replace('__CSE_JSON__',()=>JSON.stringify(data).replaceAll('<','\\u003c')));
console.log(`${terms.length} terms · ${statements.length} statements · ${strategies.size} strategies · ${operators.length} cards · ${bindings.size} bindings · ${new Set(terms.map(r=>r.repo)).size} repositories`);

// Reuse the reviewed data and Markdown indexes for the VitePress edition.
if (process.argv.includes('--site')) {
  mkdirSync(file('docs/.vitepress/generated/'), { recursive:true });
  const catalog = {
    terms,
    statements:statements.map((r,i) => ({...r,number:i+1,id:'statement-'+(i+1)})),
    operators:operators.map(({labels, reports, ...r}) => ({
      ...r, id:'operator-'+r.term, labels:labels.map(({term,id})=>({term,id})),
      reports:reports.map(name=>({name,url:sessionUrl(name)}))
    }))
  };
  write('docs/.vitepress/generated/catalog.json',JSON.stringify(catalog));
  copyFileSync(file('RxJS-CSE-Glossary.html'),file('docs/public/RxJS-CSE-Glossary.html'));
  for (const [input,output] of [['SOURCES','repositories'],['TOPICS','topics'],['SHORT-FORMS','short-forms']]) {
    // Use VitePress navigation and the page outline in place of the GitHub menus.
    const body=read(input+'.md').replace(nav+'\n\n','')
      .replace(/^\[.+\]\(#[^)]+\)( · \[.+\]\(#[^)]+\))+\n\n/m,'')
      .replaceAll('](GLOSSARY.md#','](./index.md#')
      .replaceAll('](OPERATORS.md)','](./operators.md)');
    write('docs/'+output+'.md', body);
  }
}
