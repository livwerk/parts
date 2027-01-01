import { box, group, look } from "livwerk"

export const part = { name: "Stone pier", provide: "bench.trestle-400h", params: { stone: { value: "#b2aba0", role: "stone" } } }

export default ({ stone }) => {
  const mat = look({ color: stone, rough: 0.85, on: { noise: 50, color: "#948d83", mix: 0.4 } })
  const pier = box("pier", { size: [0.08, 0.36, 0.26], mat, round: 0.014 })
  const cap = box("cap", { size: [0.08, 0.04, 0.356], mat, round: 0.002 }).at([0, 0.36, 0])
  return group("stone pier", [pier, cap])
}
