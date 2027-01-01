import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const root = join(import.meta.dirname, '..')
export const dist = join(root, 'dist')
export const official = 'livwerk/parts'
export const sha256 = (data) => createHash('sha256').update(data).digest('hex')
export const slug = (spec) => spec.replace(/^@/, '').replaceAll('/', '--')

export function fail(why) {
  throw new Error(why)
}

const names = async (dir) => (await readdir(dir, { withFileTypes: true })).filter((e) => !e.name.startsWith('.'))

export async function listings() {
  const list = []
  const home = join(root, 'community')
  for (const owner of await names(home)) {
    if (!owner.isDirectory()) fail('Put community/' + owner.name + ' inside a folder named after the GitHub owner')
    for (const file of await names(join(home, owner.name))) {
      const path = 'community/' + owner.name + '/' + file.name
      if (!/^[a-z0-9-]+\/[a-z0-9][a-z0-9._-]*\.json$/.test(owner.name + '/' + file.name)) fail(path + ': use lowercase community/<owner>/<part>.json')
      const { repository, commit, ...rest } = JSON.parse(await readFile(join(root, path), 'utf8'))
      if (Object.keys(rest).length) fail(path + ': only repository and commit are allowed')
      if (!/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(repository ?? '')) fail(path + ': repository must look like ada/my-parts')
      if (repository.split('/')[0].toLowerCase() !== owner.name) fail(path + ': the repository must belong to ' + owner.name)
      if (owner.name === 'livwerk') fail(path + ': official parts belong in packages/')
      if (!/^[a-f0-9]{40}$/.test(commit ?? '')) fail(path + ': commit must be a full 40-character commit hash')
      list.push({ path, repository, commit, name: '@' + owner.name + '/' + file.name.slice(0, -5) })
    }
  }
  return list
}

export async function download(repository, commit) {
  const url = 'https://raw.githubusercontent.com/' + repository + '/' + commit + '/registry.json'
  const reply = await fetch(url)
  if (!reply.ok) fail(url + ': HTTP ' + reply.status + '. Run livwerk registry and commit registry.json')
  const bytes = Buffer.from(await reply.arrayBuffer())
  if (bytes.length > 8 * 1024 * 1024) fail(url + ' exceeds 8 MiB')
  return bytes
}

export function pick(bytes, name) {
  const pkg = JSON.parse(bytes).packages?.find((p) => p.cards?.[0]?.package?.name === name)
  return pkg ?? fail(name + ' is not in registry.json')
}

export async function previous() {
  try {
    return JSON.parse(await readFile(join(dist, 'previous/index.json'), 'utf8'))
  } catch {
    return { parts: [] }
  }
}

export async function catalog() {
  const bytes = await readFile(join(dist, 'registry.json'))
  const own = JSON.parse(bytes).packages.map((pkg) => ({ name: pkg.cards[0].package.name, pkg, bytes, official: true }))
  const shared = []
  for (const item of await listings()) {
    const bytes = await download(item.repository, item.commit)
    shared.push({ ...item, pkg: pick(bytes, item.name), bytes, official: false })
  }
  return [...own, ...shared].map((part) => ({ ...part, mark: sha256(JSON.stringify([part.pkg.cards, part.pkg.files, part.pkg.requires, part.pkg.origins])).slice(0, 16) }))
}
