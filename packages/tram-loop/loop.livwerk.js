import { box, group, look } from "livwerk"

export const part = { name: "Tram loop", provide: "bench.trestle-400h", params: { paint: { value: "#962d28", role: "accent" } } }

export default ({ paint }) => {
  const enamel = look({ color: paint, metal: 0.32, rough: 0.28 })
  const brass = look({ color: "#dda951", metal: 0.8, rough: 0.32 })
  const pieces = [-1, 1].flatMap((s) => [
    box("rail", { size: [0.052, 0.032, 0.32], mat: enamel, round: 0.008 }).center([0, 0.2 + s * 0.184, 0]),
    ...[-0.09, 0.09].map((y) => box("post", { size: [0.052, 0.156, 0.032], mat: enamel, round: 0.005 }).center([0, 0.2 + y, s * 0.144])),
    box("collar", { size: [0.058, 0.024, 0.038], mat: brass, round: 0.004 }).center([0, 0.2, s * 0.144]),
  ])
  return group("tram loop", pieces)
}
