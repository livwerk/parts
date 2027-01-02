import { cosd, cyl, limb, plate, sind, tube } from 'livwerk'

const orbit = 0.0935
const strands = [[-0.0034, 21], [0, 31], [0.0034, 25]]

export default ({ gold, pearl, red }) => {
  const star = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 ? 0.0021 : i % 4 ? 0.0041 : 0.0062
    return [r * sind(i * 22.5), orbit + r * cosd(i * 22.5)]
  })
  const tail = strands.map(([spread, reach]) => limb('tail', {
    path: Array.from({ length: 9 }, (_, i) => {
      const t = i / 8, r = orbit + spread * (0.35 + t), a = reach * t
      return [r * sind(a), r * cosd(a), 0.0007]
    }),
    radius: [0.001, 0.0008, 0.0005, 0.00018], mat: gold,
  }))
  return [
    plate('needle', { outline: [[0.0011, -0.032], [0.0009, 0.02], [0.0003, 0.14], [-0.0003, 0.14], [-0.0009, 0.02], [-0.0011, -0.032]], depth: 0.001, mat: red }).shift({ front: 0.0005 }),
    ...tail,
    plate('star', { outline: star, depth: 0.0011, round: 0.0002, mat: gold }).shift({ front: 0.0012 }),
    cyl('head', { radius: 0.0018, height: 0.0011, round: 0.0005, mat: pearl }).lay('front').center([0, orbit, 0.0021]),
    tube('ring', { path: Array.from({ length: 32 }, (_, i) => [0.0042 * sind(i * 11.25), -0.0362 + 0.0042 * cosd(i * 11.25), 0.0006]), radius: 0.0009, loop: true, mat: red }),
  ]
}
