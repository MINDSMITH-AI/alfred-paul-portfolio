import type { Plugin } from 'vite'
import { portfolio } from './portfolio.data'
import { articlePath } from './article-pages'
import { site } from './site-metadata'

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character]!,
  )

function relatedLink(target: string) {
  if (target.startsWith('note-')) {
    const entry = portfolio.notes.find(({ id }) => 'note-' + id === target)
    return entry
      ? '<li><a href="' +
          articlePath(entry.id) +
          '">' +
          escape(entry.title) +
          '</a></li>'
      : ''
  }
  if (target.startsWith('case-')) {
    const entry = portfolio.cases.find(({ id }) => 'case-' + id === target)
    return entry
      ? '<li><a href="/#' + target + '">' + escape(entry.title) + '</a></li>'
      : ''
  }
  return (
    '<li><a href="/#' +
    escape(target.slice(8)) +
    '">Explore the portfolio</a></li>'
  )
}

function renderArticle(note: (typeof portfolio.notes)[number]) {
  const canonical = site.origin + articlePath(note.id)
  const title = escape(note.title + ' | Alfred Paul')
  const description = escape(note.summary)
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="Alfred Paul">
<meta name="theme-color" content="#f7f6f1">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="Alfred Paul Portfolio">
<meta property="og:image" content="${site.origin + site.socialImage}">
<meta property="og:image:alt" content="Portrait of Alfred Paul">
<meta name="twitter:card" content="summary">
<style>
:root{color-scheme:light;--ink:#181c22;--paper:#f7f6f1;--accent:#b8371e;--line:#d7d5cc}
*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--paper);font:17px/1.65 system-ui,sans-serif}a{color:var(--accent);text-underline-offset:4px}
header,main,footer{width:min(760px,calc(100% - 32px));margin:auto}header{display:flex;gap:15px;align-items:center;border-bottom:1px solid var(--line);padding-block:16px}
header img{display:block;width:58px;height:auto}main{padding-block:42px 30px}h1,h2{line-height:1.15;letter-spacing:-.035em}h1{font-size:clamp(2.25rem,7vw,4rem);margin:8px 0 13px}h2{font-size:1.4rem;margin-top:28px}p{margin:0 0 12px}.label{color:var(--accent);text-transform:uppercase;font:650 .76rem system-ui,sans-serif;letter-spacing:.07em}footer{border-top:1px solid var(--line);padding-block:16px 30px}
</style>
</head>
<body>
<header><a href="/" aria-label="Alfred Paul, portfolio home"><img src="${site.logo}" width="330" height="124" alt=""></a><a href="/#ai-lab">AI Knowledge Lab</a></header>
<main><article>
<p class="label">${escape(note.group)}</p><h1>${escape(note.title)}</h1><p>${description}</p>
${note.sections.map(({ heading, text }) => '<section><h2>' + escape(heading) + '</h2><p>' + escape(text) + '</p></section>').join('\n')}
<aside><h2>Related reading</h2><ul>${note.related.map(relatedLink).join('')}${'source' in note && typeof note.source === 'string' ? '<li><a href="' + escape(note.source) + '">Source and further reading</a></li>' : ''}</ul></aside>
</article></main>
<footer>Alfred Paul · <a href="/#ai-lab">Browse the AI Knowledge Lab</a></footer>
</body>
</html>`
}

export function staticArticles(): Plugin {
  const articles = new Map(
    portfolio.notes.map((note) => [articlePath(note.id), renderArticle(note)]),
  )
  const robots =
    'User-agent: *\nAllow: /\nSitemap: ' + site.origin + '/sitemap.xml\n'
  const paths = ['/', ...articles.keys()]
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths
      .map((path) => '<url><loc>' + site.origin + path + '</loc></url>')
      .join('') +
    '</urlset>\n'
  return {
    name: 'portfolio-static-articles',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split('?')[0]
        if (!path?.startsWith('/ai-lab/')) return next()
        const route = path.endsWith('/index.html')
          ? path.slice(0, -10)
          : path.endsWith('/')
            ? path
            : path + '/'
        const article = articles.get(route)
        if (!article) return next()
        response.setHeader('Content-Type', 'text/html; charset=utf-8')
        response.end(article)
      })
    },
    generateBundle() {
      for (const [path, source] of articles)
        this.emitFile({
          type: 'asset',
          fileName: path.slice(1) + 'index.html',
          source,
        })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemap,
      })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}
