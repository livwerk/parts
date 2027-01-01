import { box, group, look } from "livwerk"
import Pier from "./pier.livwerk.js"

export const part = {
  name: "Slatted bench",
  note: "Five slats on two supports. Swap the supports to change its character.",
  provide: "seating.bench",
  slots: { support: { type: "bench.trestle-400h", note: "400 mm tall, up to 80 mm wide" } },
  params: {
    width: { value: 0.88, min: 0.56, max: 1.6, unit: "m", note: "Overall width" },
    timber: { value: "#cc9156", role: "wood" },
    edge: { value: "#324c56", role: "accent" },
  },
}

export default ({ width, timber, edge }, { support: Support = Pier }) => {
  const oak = look({ color: timber, rough: 0.55, each: { color: 0.05 }, on: { noise: [6, 220], color: "#8a5a30", mix: 0.25 } })
  const rim = look({ color: edge, rough: 0.42 })
  const slats = [-2, -1, 0, 1, 2].map((i) =>
    box("slat", { size: [width, 0.04, 0.072], mat: Math.abs(i) === 2 ? rim : oak, round: 0.003 }).center([0, 0.42, i * 0.08]))
  const beams = [-0.105, 0.105].map((z) =>
    box("beam", { size: [width - 0.28, 0.064, 0.032], mat: oak, round: 0.004 }).center([0, 0.368, z]))
  const ends = [-1, 1].map((s) => {
    const support = Support().center([s * (width / 2 - 0.1), 0.2, 0])
    return group("end", [support], { slots: { support } })
  })
  return group("bench", [...slats, ...beams, ...ends])
}
