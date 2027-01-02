import { ball, cosd, cyl, lathe, limb, plate, sind, tube } from 'livwerk'

const center = 0.062
const polar = (r, deg) => [r * sind(deg), center + r * cosd(deg)]
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))

export default ({ gold, amber, pearl }) => {
  const rays = 16
  const step = 360 / rays
  const flame = (i) => {
    const a = i * step, sway = i % 2 * step * 0.3
    return [polar(0.0112, a - step * 0.42), polar(0.0146, a - step * 0.2 - sway), polar(i % 2 ? 0.0188 : 0.0212, a), polar(0.0146, a + step * 0.24 - sway)]
  }
  const ring = (name, r, radius, mat) => tube(name, { path: seq(48, i => [...polar(r, i * 7.5), 0.0024]), radius, loop: true, mat })
  const stem = [1, -1].map(s => limb('stem', {
    path: [[0, 0.003, 0.0018], [s * 0.0078, 0.017, 0.0018], [s * 0.006, 0.031, 0.0018], [s * 0.0008, 0.0445, 0.0018]], radius: [0.0015, 0.0019, 0.0017, 0.001], mat: gold,
  }))
  return [
    ...stem,
    limb('spine', { path: [[0, 0.004, 0.0016], [0, 0.044, 0.0016]], radius: [0.0009, 0.0006], mat: gold }),
    ball('pearl', { radius: 0.0023, mat: pearl }).center([0, 0.0225, 0.002]),
    plate('rays', { outline: seq(rays, flame).flat(), depth: 0.0016, round: 0.0003, mat: gold }).shift({ front: 0.0014 }),
    lathe('disc', { profile: [[0, 0], [0.0098, 0], [0.0098, 0.0008], [0.0066, 0.0021], [0, 0.0027]], curve: true, mat: amber }).lay('front').center([0, center, 0.0031]),
    ring('rim', 0.0104, 0.001, gold),
    ring('halo', 0.0236, 0.0007, gold),
    ...seq(12, i => ball('star', { radius: 0.0014, mat: pearl }).center([...polar(0.0236, i * 30), 0.0024])),
    plate('spear', { outline: [[0, 0.0785], [0.0038, 0.0868], [0.0012, 0.092], [0, 0.109], [-0.0012, 0.092], [-0.0038, 0.0868]], depth: 0.002, round: 0.0004, mat: gold }).shift({ front: 0.0014 }),
    cyl('bead', { radius: 0.0014, height: 0.0012, round: 0.0005, mat: amber }).lay('front').center([0, 0.0868, 0.0028]),
  ]
}
