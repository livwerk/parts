import { box, cosd, cyl, group, loft, look, sind } from "livwerk"

export const part = {
  name: "Petal dial",
  provide: "lighting.dial",
  params: {
    radius: { value: 0.019, min: 0.014, max: 0.024, unit: "m" },
    height: { value: 0.013, min: 0.009, max: 0.018, unit: "m" },
    glaze: { value: "#a7dace", role: "glaze" },
    stone: { value: "#164b50", role: "accent" },
    trim: { value: "#cc964c", role: "hardware" },
  },
}

export default ({ radius, height, glaze, stone, trim }) => {
  const celadon = look({ color: glaze, rough: 0.19, coat: 0.62 })
  const ink = look({ color: stone, rough: 0.25, coat: 0.45 })
  const gilt = look({ color: trim, metal: 0.9, rough: 0.22 })
  const petals = (y, scale, relief) => ({
    at: [0, height * y, 0], facing: [0, 1, 0],
    section: Array.from({ length: 96 }, (_, i) => {
      const r = radius * (scale - relief * (1 - cosd(45 * i)))
      return [r * cosd(3.75 * i), r * sind(3.75 * i)]
    }),
  })
  const ring = cyl("ring", { radius: radius * 0.68, height: 0.003, mat: ink })
  const bloom = loft("bloom", { sections: [petals(0, 0.73, 0), petals(0.24, 0.94, 0.05), petals(0.68, 1, 0.065), petals(0.87, 0.94, 0.05), petals(1, 0.72, 0)], up: [0, 0, -1], caps: true, curve: false, mat: celadon }).on(ring.top, { sink: 0 })
  const ridge = box("ridge", { size: [radius * 0.38, height * 0.38, radius * 1.24], round: height * 0.14, mat: ink }).on(bloom.top, { sink: 0 })
  const star = cyl("star", { radius: radius * 0.082, height: 0.0005, mat: gilt }).on(ridge.top, { front: radius * 0.31, sink: 0 })
  return group("petal dial", [ring, bloom, ridge, star])
}
