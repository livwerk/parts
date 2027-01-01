import { execFileSync } from 'node:child_process'
import { fail, listings, root } from './listings.mjs'

const { PR_AUTHOR: author, PR_BASE: base, GITHUB_TOKEN: token } = process.env
const api = async (path) => {
  const reply = await fetch('https://api.github.com/' + path, { headers: { authorization: 'Bearer ' + token, accept: 'application/vnd.github+json' } })
  return { status: reply.status, body: reply.status === 200 ? await reply.json() : null }
}
const changed = execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', base + '...HEAD'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean)
await listings()
if (author !== 'livwerk') {
  const other = changed.filter((p) => !p.startsWith('community/'))
  const owners = new Set(changed.filter((p) => p.startsWith('community/')).map((p) => p.split('/')[1]))
  if (owners.size && other.length) fail('A listing may only change files in community/: ' + other.join(', '))
  for (const owner of owners) {
    if (owner === author.toLowerCase()) continue
    const member = await api('orgs/' + owner + '/public_members/' + author)
    if (member.status !== 204) fail('Only ' + owner + ' can list @' + owner + ' parts. Members of an organization need a public membership')
  }
}
console.log('Author and listing format are valid')
