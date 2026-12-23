import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'

const root = resolve('docs')
const errors = []
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
}
const pages = walk(root).filter(path => path.endsWith('.md') && !path.includes('/diagrams/'))
const names = new Set(['initial','scope','container','holder','evolution','future','cards','combat'])
let diagrams = 0
let links = 0
for (const path of pages) {
  const text = readFileSync(path, 'utf8')
  for (const match of text.matchAll(/<DiagramViewer\s+diagram="([^"]+)"\s*\/>/g)) {
    const name = match[1]
    diagrams++
    if (!names.has(name) || !existsSync(join(root, 'public', 'diagrams', name + '.svg')) || !existsSync(join(root, 'diagrams', name + '.mmd')))
      errors.push(path + ': missing or invalid diagram: ' + name)
  }
  if (text.includes('class="architecture-diagram"') || text.includes('```mermaid'))
    errors.push(path + ': legacy diagram found')
  for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
    const url = match[1].split('#')[0].split('?')[0]
    if (!url || /^(https?:|mailto:)/.test(url)) continue
    links++
    if (url.startsWith('/')) {
      const stem = join(root, url.replace(/^\//,''))
      if (![stem, stem + '.md', join(stem, 'index.md')].some(existsSync)) errors.push(path + ': broken internal link ' + url)
    } else {
      const stem = resolve(dirname(path),url)
      if (![stem, stem + '.md', join(stem, 'index.md')].some(existsSync)) errors.push(path + ': broken relative link ' + url)
    }
  }
}
if (diagrams !== names.size) errors.push('expected ' + names.size + ' registered diagram uses, found ' + diagrams)
if (errors.length) {
  console.error('Site verification failed:\n' + errors.map(e => '- ' + e).join('\n'))
  process.exit(1)
}
console.log('Site verification passed:',pages.length,'Markdown pages,',links,'internal links,',diagrams,'diagrams')
