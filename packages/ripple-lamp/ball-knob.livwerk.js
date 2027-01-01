import { ball } from "livwerk"

export const part = {
  name: "Ball knob",
  provide: "lamp.knob",
  params: { size: { value: 0.012, min: 0.008, max: 0.02, unit: "m" }, metal: { value: "#d9a662", role: "hardware" } },
}

export default ({ size, metal }) =>
  ball("ball knob", { radius: size }).look({ color: metal, metal: 1, rough: 0.25 })
