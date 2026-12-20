import { defineConfig } from 'vitepress'

const project = 'https://github.com/hansschenker/rxjs-cse-glossary'
export default defineConfig({
  base: '/rxjs-cse-glossary/',
  title: 'RxJS CSE Glossary',
  description: 'A searchable guide to the terms, operator strategies and essential statements behind the RxJS Construction Engine.',
  lang: 'en',
  head: [
    ['link', { rel: 'icon', href: '/rxjs-cse-glossary/mark.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#941958' }]
  ],
  sitemap: { hostname: 'https://netxpert.ch/rxjs-cse-glossary/' },
  themeConfig: {
    siteTitle: 'RxJS CSE',
    logo: '/mark.svg',
    nav: [
      { text: 'Glossary', link: '/', activeMatch: '^/$' },
      { text: 'Statements', link: '/statements' },
      { text: 'Operators', link: '/operators' },
      { text: 'Indexes', items: [
        { text: 'Topics', link: '/topics' },
        { text: 'Short forms & symbols', link: '/short-forms' },
        { text: 'Repositories', link: '/repositories' }
      ]},
      { text: 'Reading guide', link: '/guide' }
    ],
    socialLinks: [{ icon: 'github', link: project }],
    footer: {
      message: 'Main contributor to the glossary and website · <a href="https://chatgpt.com/">ChatGPT (OpenAI)</a>',
      copyright: 'Research direction · <a href="https://github.com/hansschenker">Hans Schenker</a> &nbsp; · &nbsp; <a href="https://netxpert.ch/">RxJS Project Portfolio</a>'
    },
    outline: { level: 2, label: 'On this page' },
    docFooter: { prev: false, next: false }
  }
})
