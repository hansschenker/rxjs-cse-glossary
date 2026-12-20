<script setup>
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { withBase } from 'vitepress'
import catalog from '../generated/catalog.json'

const { mode } = defineProps({ mode: { type: String, required: true } })
const terms = mode === 'terms'
const operators = mode === 'operators'
const statements = mode === 'statements'
const all = catalog[mode]
const collection = {
  terms: { title:'RxJS CSE Glossary', prompt:'Search terms and definitions', detail:'Explore the vocabulary behind the RxJS Construction Engine.' },
  operators: { title:'Operator index', prompt:'Search switchMap, OP-09 or CON.Latest', detail:'Follow an operator to its behavior card, strategy and review. Names on the same row are exact aliases in the pipeable inventory.' },
  statements: { title:'Essential statements', prompt:'Search a phrase, concept or statement number', detail:'Choose one idea to explore. Each statement links to a definition and the text behind it. Discussion marks wording from our conversations.' }
}[mode]

const query=ref(''), topic=ref(''), repo=ref(''), initial=ref('')
const field=shallowRef(null)
const scrolled=ref(false)
const trackScroll = () => { scrolled.value = window.scrollY > 880 }
const featured=ref(catalog.statements.length-1)
const selection=computed(()=>catalog.statements[featured.value])
const rotate = step => {
  const total=catalog.statements.length
  featured.value=(featured.value+step+total)%total
}
const choices = key => [...new Set(all.map(row=>row[key]))].sort()
const topics=choices('topic'), repos=choices('repo')
const letters=['', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#']
const fold = s => s.normalize('NFKD').replace(/\p{M}/gu,'').replace(/[‐‑‒–—−]/g,'-').toLowerCase().trim()
const entries=all.map(row=>{
  const keys = statements ? [String(row.number),'#'+row.number,'statement '+row.number,row.text,row.related] : [row.term,...row.aliases]
  const names=keys.map(fold)
  const haystack=fold([...keys,row.topic,row.repo,row.definition,row.related,row.origin].join(' '))
  const first=names[0][0].toUpperCase()
  const letter=/^[A-Z]$/.test(first) ? first : '#'
  return { row,names,haystack,letter }
})
// Put punctuation after the ordinary alphabet in the web edition.
if (terms) entries.sort((a,b)=>Number(a.letter==='#') - Number(b.letter==='#'))
const matches = computed(()=>{
  const q=fold(query.value)
  const words=q.split(/\s+/)
  const found=entries.filter(({row,haystack})=>
    (!topic.value || row.topic===topic.value) && (!repo.value || row.repo===repo.value)
      && words.every(word=>haystack.includes(word)))
  if(q) {
    const rank = ({names})=>names.includes(q)?0:names.some(n=>n.startsWith(q))?1:names.some(n=>n.includes(q))?2:3
    found.sort((a,b)=>rank(a)-rank(b))
  }
  return found
})
const possible=computed(()=>new Set(matches.value.map(entry=>entry.letter)))
const results=computed(()=>initial.value ? matches.value.filter(entry=>entry.letter===initial.value) : matches.value)
const filtered=computed(()=>query.value||topic.value||repo.value||initial.value)
function reset() {
  query.value=topic.value=repo.value=initial.value=''
  field.value.focus()
}
const linkToTerm = id => withBase('/')+'#'+id
const aliases = row => row.aliases.filter(name=> !row.term.includes(name)).join(' · ')
function restore() {
  const params = new URLSearchParams(location.search)
  query.value = params.get('q') || ''
  topic.value = topics.includes(params.get('topic')) ? params.get('topic') : ''
  repo.value = repos.includes(params.get('repo')) ? params.get('repo') : ''
  initial.value = letters.includes(params.get('letter')) ? params.get('letter') : ''
}
function shortcut(event) {
  if (event.key==='/' && !event.altKey && !event.metaKey && !event.ctrlKey && !event.target.closest('input,select,textarea,[contenteditable]')) {
    event.preventDefault()
    field.value.focus()
  }
}
onMounted(()=>{
  restore()
  trackScroll()
  window.addEventListener('scroll',trackScroll,{passive:true})
  window.addEventListener('popstate', restore)
  window.addEventListener('keydown',shortcut)
  watch([query,topic,repo,initial],()=>{
    const current = new URL(location.href)
    const before = current.search
    for (const [key,value] of Object.entries({ q:query.value, topic:topic.value, repo:repo.value, letter:initial.value })) {
      if (value) current.searchParams.set(key,value)
      else current.searchParams.delete(key)
    }
    if (before!==current.search) {
      current.hash=''
      history.replaceState(history.state,'',current)
    }
  })
})
onUnmounted(()=>{
  window.removeEventListener('scroll',trackScroll)
  window.removeEventListener('popstate',restore)
  window.removeEventListener('keydown',shortcut)
})
</script>

<template>
  <main class="explorer" id="collection">
    <header class="intro" :class="{ landing:terms }">
      <div>
        <p class="eyebrow"><span class="signal" aria-hidden="true"></span> RxJS 7.8.2 <span aria-hidden="true">/</span> {{terms ? repos.length+' repositories' : all.length+' '+(operators?'cards':'statements')}}</p>
        <h1 v-if="terms">RxJS CSE <em>Glossary</em></h1>
        <h1 v-else>{{collection.title}}</h1>
        <p class="summary">{{collection.detail}}</p>
        <nav v-if="terms" aria-label="Browse the glossary">
          <a :href="withBase('/topics.html')">Topics</a>
          <a :href="withBase('/short-forms.html')">Short forms</a>
          <a :href="withBase('/repositories.html')">Repositories</a>
        </nav>
      </div>
      <aside v-if="terms" aria-label="Featured statement">
        <div class="caption">
          <a :href="withBase('/statements.html')+'#'+selection.id">Statement {{selection.number}} of {{catalog.statements.length}} ↗</a>
          <div class="pager">
            <button type="button" aria-label="Previous statement" @click="rotate(-1)">←</button>
            <button type="button" aria-label="Next statement" @click="rotate(1)">→</button>
          </div>
        </div>
        <p aria-live="polite">{{selection.text}}</p>
      </aside>
    </header>

    <div role="search" class="lookup">
      <div class="selectors" :class="{ compact:operators }">
        <label class="searchbox">
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="10" cy="10" r="7"/><path d="M16 16l5 5"/>
          </svg>
          <input v-model="query" ref="field" type="search" :aria-label="collection.prompt" :placeholder="collection.prompt" autocomplete="off" @input="initial=''" />
          <kbd v-if="!query" aria-hidden="true">/</kbd>
        </label>
        <select v-model="topic" :aria-label="operators?'Strategy':'Topic'" @change="initial=''">
          <option value="">{{operators ? 'All strategies' : 'All topics'}}</option>
          <option v-for="item in topics" :key="item" :value="item">{{item}}</option>
        </select>
        <select v-if="!operators" v-model="repo" aria-label="Repository" @change="initial=''">
          <option value="">All repositories</option>
          <option v-for="item in repos" :key="item" :value="item">{{item}}</option>
        </select>
      </div>
      <div v-if="!statements" class="alphabet" role="group" aria-label="First letter">
        <button v-for="key in letters" :key="key" type="button" :aria-pressed="initial===key"
          :aria-label="key==='#'?'Symbols':key||'All letters'" :disabled="!!key && !possible.has(key) && initial!==key"
          @click="initial=key">{{key||'All'}}</button>
      </div>
      <div class="status">
        <div role="status">{{ results.length }} {{filtered ? 'of '+all.length+' ' : ''}}{{operators?'operator cards':mode}}</div>
        <button v-if="filtered" type="button" @click="reset">Clear filters ×</button>
        <a v-else-if="terms" :href="withBase('/guide.html#sources-and-contributors')">Main contributor · ChatGPT (OpenAI)</a>
      </div>
    </div>
    <div v-if="!results.length" class="empty">
      <p>No matches. Try a shorter search or clear a filter.</p>
      <a v-if="!operators" :href="withBase('/operators.html')+'?q='+encodeURIComponent(query)">Search the operator index →</a>
      <a v-else :href="withBase('/')+'?q='+encodeURIComponent(query)">Search the glossary →</a>
    </div>
    <div v-for="{row} in results" :key="row.id" :id="row.id" class="entry" :class="{ principle:statements }">
      <div v-if="statements" class="number">
        <a :href="'#'+row.id" :aria-label="'Statement '+row.number">№ {{String(row.number).padStart(2,'0')}}</a>
        <p>{{row.topic}}</p>
      </div>
      <div v-else>
        <h2><a :href="'#'+row.id">{{row.term}}</a></h2>
        <div v-if="terms && aliases(row)" class="aka">{{aliases(row)}}</div>
        <div v-if="operators && row.names[1]" class="aka">Alias · {{row.names[1]}}</div>
      </div>
      <div>
        <p v-if="statements"><strong>{{row.text}}</strong></p>
        <p v-else>{{row.definition}}</p>
        <div class="connections">
          <template v-if="terms"><span>{{row.topic}}</span></template>
          <template v-else-if="operators">
            <a class="chip" :href="linkToTerm(row.strategyId)">{{row.topic}}</a>
            <a v-for="x in row.labels" :key="x.id" :href="linkToTerm(x.id)">{{x.term}}</a>
            <a v-for="x in row.reports" :key="x.name" :href="x.url" target="_blank" rel="noopener">{{x.name}} ↗</a>
          </template>
          <template v-else>
            <a :href="linkToTerm(row.termId)">{{row.related}}</a>
            <span v-if="row.origin==='Discussion'">Discussion</span>
          </template>
          <a class="source" :href="row.url" target="_blank" rel="noopener">{{operators ? 'Behavior card' : row.repo}} ↗</a>
        </div>
      </div>
    </div>
    <a v-if="scrolled" class="back-search" href="#collection" aria-label="Back to search" title="Back to search">↑</a>
  </main>
</template>
