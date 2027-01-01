import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { catalog, dist, fail, official, sha256 } from './listings.mjs'

const commit = process.argv[2]
if (!/^[a-f0-9]{40}$/.test(commit ?? '')) fail('Expected the commit that contains registry.json')
const views = JSON.parse(await readFile(join(dist, 'views.json'), 'utf8'))
const number = (n) => Number.isFinite(n) && n >= 0 ? n : fail('Invalid preview data')

function view(raw, spec) {
  if (!/^previews\/[a-z0-9._-]+\.webp$/.test(raw?.preview ?? '') || raw.size?.length !== 3) fail('Missing preview of ' + spec)
  return { preview: raw.preview, tris: number(raw.tris), size: raw.size.map(number), issues: number(raw.issues) }
}

const parts = (await catalog()).map((part) => ({
  registry: 'github:' + (part.official ? official + '#' + commit : part.repository + '#' + part.commit),
  digest: sha256(part.bytes),
  official: part.official,
  mark: part.mark,
  cards: part.pkg.cards,
  requires: part.pkg.requires,
  views: Object.fromEntries(part.pkg.cards.map((c) => [c.package.import, view(views[part.name]?.[c.package.import], c.package.import)])),
}))
const names = parts.map((p) => p.cards[0].package.name)
if (new Set(names).size !== names.length) fail('Duplicate part name')
await writeFile(join(dist, 'index.json'), JSON.stringify({ format: 'livwerk.index/1', parts }) + '\n')
console.log(parts.length + ' parts')
