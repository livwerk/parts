import { cosd, cyl, group, lathe, lerp, rand, ribbon, sind } from "livwerk"

export const part = {
  name: "Potted plant",
  provide: "decor.plant",
  params: {
    leaves: { value: 32, min: 6, max: 60, step: 1, note: "Number of leaves" },
    long: { value: 0.36, min: 0.15, max: 0.6, unit: "m", note: "Leaf length" },
    droop: { value: 0.45, min: 0, max: 1, note: "How far the tips hang" },
    wide: { value: 0.036, min: 0.012, max: 0.07, unit: "m", note: "Leaf width" },
    seed: { value: 3, min: 1, max: 99, step: 1, note: "Another number, another plant" },
    leaf: { value: "#4c8a55", note: "Leaf color" },
    clay: { value: "#bf6b45", note: "Pot color" },
  },
}

export default ({ leaves, long, droop, wide, seed, leaf, clay }) => {
  const pot = lathe("pot", { profile: [
    { radius: 0, height: 0 }, { radius: 0.07, height: 0 }, { radius: 0.098, height: 0.14 },
    { radius: 0.112, height: 0.142, round: 0.003 }, { radius: 0.112, height: 0.175, round: 0.003 },
    { radius: 0.099, height: 0.175, round: 0.003 }, { radius: 0.096, height: 0.15 }, { radius: 0, height: 0.15 },
  ] }).look({ color: clay, rough: 0.85, on: { noise: 60, color: "#a4573a", mix: 0.4 } })
  const soil = cyl("soil", { radius: 0.095, height: 0.012, round: 0 })
    .look({ color: "#4b3a2d", rough: 0.95, on: { noise: 6, bump: 1.5, color: "#6b5440", mix: 0.4 } }).at([0, 0.146, 0])

  const blades = Array.from({ length: leaves }, (_, i) => {
    const turn = i * 137.5 + 20 * rand(seed * 50 + i)
    const age = i / leaves
    const size = long * lerp(0.6, 1, rand(seed * 90 + i))
    const reach = size * lerp(0.25, 0.8, age)
    const at = (out, up) => [sind(turn) * (0.02 + reach * out), 0.155 + size * up, cosd(turn) * (0.02 + reach * out)]
    const sag = droop * age
    return ribbon("leaf", { path: [at(0, -0.02), at(0.2, 0.5), at(0.6, 0.85 - sag * 0.35), at(1, 0.95 - sag)], width: [wide * 0.3, wide, wide * 0.85, wide * 0.06], thick: 0.0016, up: [sind(turn), 0.5, cosd(turn)], through: true, }).look({ color: leaf, rough: 0.42, each: { color: 0.12 } })
  })
  return group("plant", [pot, soil, ...blades])
}
