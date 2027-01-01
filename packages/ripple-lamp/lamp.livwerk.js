import { around, box, cosd, cyl, group, look } from "livwerk"
import BallKnob from "./ball-knob.livwerk.js"

export const part = {
  name: "Ripple lamp",
  provide: "lighting.table-lamp",
  slots: { knob: { type: "lamp.knob", note: "Sits on the cap, up to 40 mm across" } },
  params: {
    height: { value: 0.26, min: 0.14, max: 0.42, unit: "m", note: "Height of the light" },
    radius: { value: 0.1, min: 0.06, max: 0.16, unit: "m", note: "Radius of the ring of fins" },
    fins: { value: 44, min: 12, max: 72, step: 1, note: "How many fins" },
    wave: { value: 0.5, min: 0, max: 0.8, note: "How deep the wave cuts" },
    timber: { value: "#b8673a", role: "wood" },
    lacquer: { value: "#24323b", role: "accent" },
  },
  presets: { tall: { height: 0.4, radius: 0.08, fins: 36 } },
}

export default ({ height, radius, fins, wave, timber, lacquer }, { knob: Knob = BallKnob }) => {
  const dark = look({ color: lacquer, rough: 0.32, coat: 0.3 })
  const base = cyl("base", { radius: radius + 0.02, height: 0.016, round: 0.005, mat: dark })
  const core = cyl("core", { radius: radius * 0.76, height, round: 0.004 })
    .look({ color: "#fff1dc", rough: 0.6, glow: { color: "#ffcf8c", power: 1.4 } }).on(base)
  const cap = cyl("cap", { radius: radius * 0.84, height: 0.012, round: 0.004, mat: dark }).on(core)
  const knob = Knob().on(cap)
  const ring = around({ count: fins, radius }, (at, i) =>
    box("fin", { size: [0.007, height * (1 - wave * (0.5 - 0.5 * cosd((1080 * i) / fins))), 0.022], round: 0.003 })
      .look({ color: timber, rough: 0.5 }).on(base, at))
  return group("ripple lamp", [base, core, cap, knob, ...ring], { slots: { knob }, spots: { top: cap.top } })
}
