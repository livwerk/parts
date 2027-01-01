import { box, cyl, group, look } from "livwerk"

export const part = {
  name: "Moon dial",
  provide: "lighting.dial",
  params: {
    radius: { value: 0.016, min: 0.012, max: 0.021, unit: "m" },
    trim: { value: "#dda865", role: "hardware" },
    stone: { value: "#303334", role: "accent" },
  },
}

export default ({ radius: r, trim, stone }) => {
  const brass = look({ color: trim, metal: 0.82, rough: 0.29 })
  const glaze = look({ color: stone, rough: 0.24, coat: 0.38 })
  const halo = cyl("halo", { radius: r + 0.003, height: 0.002, mat: brass })
  const wheel = cyl("wheel", { radius: r, top: r * 0.86, height: 0.009, mat: glaze }).on(halo.top, { sink: 0 })
  const moon = cyl("moon", { radius: r * 0.74, height: 0.001, mat: brass }).on(wheel.top, { sink: 0 })
  const mark = box("mark", { size: [0.0016, 0.0006, r * 0.46], mat: glaze }).on(moon.top, { front: r * 0.4, sink: 0 })
  return group("moon dial", [halo, wheel, moon, mark])
}
