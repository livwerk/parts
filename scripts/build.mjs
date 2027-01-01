import { execFileSync } from 'node:child_process'
import { appendFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import sharp from 'sharp'
import { catalog, dist, previous, root, slug } from './listings.mjs'

const cli = process.env.LIVWERK_CLI ?? join(dirname(createRequire(import.meta.url).resolve('@livwerk/cli')), 'cli.js')
const livwerk = (args, cwd) => execFileSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8', maxBuffer: 64 << 20, timeout: 600_000, env: { PATH: process.env.PATH, HOME: process.env.HOME } })
const lines = []

async function render(part, card) {
  const dir = await mkdtemp(join(tmpdir(), 'livwerk-part-'))
  const spec = card.package.import
  try {
    await writeFile(join(dir, 'source.json'), part.bytes)
    livwerk(['add', spec, '--registry', './source.json'], dir)
    await writeFile(join(dir, 'main.livwerk.js'), 'import Part from ' + JSON.stringify(spec) + '\nPart()\n')
    livwerk(['run', 'main.livwerk.js', '--trust', '--quiet', '--render', 'none', '--views', 'iso', '--cell', '720', '--out', 'out'], dir)
    const report = JSON.parse(await readFile(join(dir, 'out/report.json'), 'utf8'))
    const preview = slug(spec) + '-' + part.mark + '.webp'
    await sharp(join(dir, 'out/sheet.png')).webp({ quality: 82 }).toFile(join(dist, 'previews', preview))
    const found = report.issues.map((i) => i.kind + ' ' + i.who)
    lines.push('| ' + [spec, card.package.version, card.package.declaredLicense, report.tris, report.size.map((n) => n.toFixed(2)).join(' × ') + ' m', found.join(', ') || 'none'].join(' | ') + ' |')
    return { preview: 'previews/' + preview, tris: report.tris, size: report.size.map((n) => Math.round(n * 1e4) / 1e4), issues: found.length }
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

await mkdir(join(dist, 'previews'), { recursive: true })
livwerk(['registry', '.', '--out', join(dist, 'registry.json')], root)
const before = new Map((await previous()).parts.map((p) => [p.cards[0].package.name, p]))
const views = {}
const sources = []
for (const part of await catalog()) {
  const old = before.get(part.name)
  if (old?.mark === part.mark) {
    views[part.name] = old.views
    continue
  }
  const version = part.pkg.cards[0].package.version
  if (old && old.cards[0].package.version === version) throw new Error(part.name + ' changed but is still ' + version + '. Raise its version')
  views[part.name] = {}
  for (const card of part.pkg.cards) views[part.name][card.package.import] = await render(part, card)
  const base = part.official ? '' : 'https://github.com/' + part.repository + '/blob/' + part.commit + '/registry.json'
  sources.push('<details><summary>' + part.name + ' source ' + base + '</summary>\n\n' + Object.entries(part.pkg.files).filter(([f]) => f !== 'LICENSE').map(([f, text]) => '`' + f + '`\n\n~~~~~~js\n' + text + '\n~~~~~~').join('\n\n') + '\n\n</details>')
}
await writeFile(join(dist, 'views.json'), JSON.stringify(views))
const summary = ['| Part | Version | License | Triangles | Size | Issues |', '| --- | --- | --- | --- | --- | --- |', ...lines, '', ...sources].join('\n') + '\n'
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary.slice(0, 900_000))
console.log(lines.join('\n') || 'Nothing changed')
