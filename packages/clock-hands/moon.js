import { cosd, cyl, limb, plate, sind, tube } from 'livwerk'

const center = 0.0975
const arc = (r, up, from, to) => Array.from({ length: 40 }, (_, i) => {
  const a = from + (to - from) * i / 39
  return [r * sind(a), center + up + r * cosd(a)]
})
const crescent = (r) => {
  const hollow = r * 0.8, up = r * 0.36
  const y = (r * r - hollow * hollow + up * up) / (2 * up), x = Math.sqrt(r * r - y * y)
  const outer = Math.atan2(x, y) * 180 / Math.PI, inner = Math.atan2(x, y - up) * 180 / Math.PI
  return [...arc(r, 0, outer, 360 - outer), ...arc(hollow, up, 360 - inner, inner).slice(1, -1)]
}

export default ({ gold, pearl, ruby }) => {
  const leaf = (s, root, long) => limb('leaf', {
    path: [[0, root, 0.0012], [s * long * 0.2, root + long * 0.32, 0.0012], [s * long * 0.16, root + long * 0.7, 0.0012], [0, root + long, 0.0012]], radius: [0.0008, 0.0013, 0.0011, 0.0005], mat: gold,
  })
  const leaves = [1, -1].flatMap(s => [leaf(s, 0.022, 0.034), leaf(s, 0.057, 0.02)])
  return [
    ...leaves,
    plate('stem', { outline: [[0.0016, -0.024], [0.0027, 0], [0.0014, 0.0875], [-0.0014, 0.0875], [-0.0027, 0], [-0.0016, -0.024]], depth: 0.0018, round: 0.0006, mat: gold }).shift({ front: 0.0009 }),
    plate('crescent', { outline: crescent(0.0122), depth: 0.0014, round: 0.0003, mat: gold }).shift({ front: 0.0009 }),
    plate('moonlight', { outline: crescent(0.0109).map(([x, y]) => [x * 0.985, y - 0.0001]), depth: 0.0012, round: 0.0004, mat: pearl }).shift({ front: 0.0017 }),
    plate('star', { outline: [[0, center - 0.0052], [0.0013, center + 0.0005], [0.0056, center + 0.0022], [0.0015, center + 0.004], [0, 0.1385], [-0.0015, center + 0.004], [-0.0056, center + 0.0022], [-0.0013, center + 0.0005]], depth: 0.0014, round: 0.0003, mat: gold }).shift({ front: 0.0011 }),
    tube('setting', { path: Array.from({ length: 32 }, (_, i) => [0.0042 * sind(i * 11.25), -0.0275 + 0.0042 * cosd(i * 11.25), 0.0012]), radius: 0.001, loop: true, mat: gold }),
    cyl('stone', { radius: 0.0036, height: 0.002, round: 0.0009, mat: ruby }).lay('front').center([0, -0.0275, 0.0012]),
  ]
}
