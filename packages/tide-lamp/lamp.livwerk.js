import { box, group, loft, look, row, scene, tube } from "livwerk"
import MoonDial from "./moon-dial.livwerk.js"

export const part = {
  name: "Tide lamp",
  provide: "lighting.nightlight",
  slots: { dial: { type: "lighting.dial", note: "Seats on its bottom center, 48 mm across at most" } },
  params: {
    width: { value: 0.216, min: 0.17, max: 0.29, unit: "m", note: "Overall width" },
    depth: { value: 0.106, min: 0.09, max: 0.14, unit: "m", note: "Overall depth" },
    rise: { value: 0.118, min: 0.08, max: 0.18, unit: "m", note: "Height of the glowing core" },
    count: { value: 48, min: 36, max: 64, step: 4, note: "Number of slats" },
    tide: { value: 0.38, min: 0, max: 0.65, note: "How low the slats dip" },
    timber: { value: "#994b30", role: "wood" },
    lacquer: { value: "#252733", role: "accent" },
    trim: { value: "#dda865", role: "hardware" },
    light: { value: "#ffcf85" },
  },
}

export default ({ width, depth, rise, count, tide, timber, lacquer, trim, light }, { dial = MoonDial }) => {
  const paint = look({ color: lacquer, coat: 0.32, rough: 0.31 })
  const slat = look({ color: timber, rough: 0.5, each: { color: 0.06 } })
  const brass = look({ color: trim, metal: 0.82, rough: 0.29 })
  const milk = look({ color: "#fff1da", rough: 0.57, glow: { color: light, power: 1.5 } })
  const x = width / 2, z = depth / 2, deck = 0.019, top = deck + rise
  const outline = scene.contour([[-x, 0, z], [x, 0, z], [x, 0, -z], [-x, 0, -z]]).round(depth * 0.39)

  const stack = (name, mat, layers) => loft(name, { sections: layers.map(([y, inset]) => ({
    at: [0, y, 0], facing: outline.normal,
    section: (inset ? outline.offset(-inset) : outline).points.map(([u, , v]) => [u, -v]),
  })), mat, curve: false, caps: true, up: [0, 0, -1] })

  const foot = stack("foot", paint, [[0, 0.016], [0.005, 0.014]])
  const hull = stack("hull", paint, [[0.005, 0.006], [0.009, 0.001], [0.011, 0], [0.017, 0], [deck, 0.002]])
  const line = tube("waterline", { path: outline.offset(-0.0002, 0.013).points, section: 0.00085, loop: true, up: outline.normal, mat: brass })
  const core = stack("core", milk, [[deck, 0.016], [deck + 0.005, 0.013], [top - 0.005, 0.013], [top, 0.016]])
  const lid = stack("lid", paint, [[top, 0.009], [top + 0.004, 0.009], [top + 0.008, 0.014]])
  const knob = dial({ trim, stone: lacquer }).on(lid.top, { left: width * 0.2, sink: 0 })

  const rail = outline.offset(-0.007, deck)
  const wide = Math.min(0.006, (rail.length / count) * 0.44)
  const slats = row({ along: rail, face: "out", count }, (at, i) => {
    const far = Math.abs(((4 * i) / count) % 2 - 1)
    const drop = far ** 2 * (3 - 2 * far)
    const crest = far < 1 / count
    return box(crest ? "crest" : "slat", { size: [wide, rise * (0.92 - tide * drop), 0.008], round: wide * 0.31, mat: crest ? brass : slat }).on(at, { sink: 0 })
  })
  return group("tide lamp", [foot, hull, line, core, lid, knob, ...slats], { slots: { dial: knob } })
}
