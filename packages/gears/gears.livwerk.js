import { around, cyl, group, look } from "livwerk"
import gear from "./gear.js"

export const part = {
  name: "Planetary gears",
  provide: "mechanism.gears",
  params: {
    turn: { value: 0, min: 0, max: 360, unit: "deg", note: "Turn the center gear" },
    sun: { value: 18, min: 12, max: 30, step: 2, note: "Teeth on the center gear" },
    planet: { value: 12, min: 10, max: 24, step: 2, note: "Teeth on each small gear" },
    idlers: { value: 3, min: 1, max: 4, step: 1, note: "Number of small gears" },
    module: { value: 0.006, min: 0.004, max: 0.008, unit: "m", note: "Tooth size" },
  },
}

export default ({ turn, sun, planet, idlers, module }) => {
  const brass = look({ color: "#d3a55b", metal: 1, rough: 0.28 })
  const copper = look({ color: "#b9694a", metal: 1, rough: 0.32 })
  const steel = look({ color: "#5c6a72", metal: 0.9, rough: 0.35 })
  const reach = (module * (sun + planet)) / 2
  const rim = reach + (module * planet) / 2 + module * 2.4

  const plate = cyl("plate", { radius: rim, height: 0.008, round: 0.003 }).look({ color: "#24323b", rough: 0.4, coat: 0.3 })
  const seat = (name, x, z, teeth, angle, mat) => {
    const pin = cyl("arbor", { radius: module * 1.1, height: 0.026, round: 0.0015, mat: steel }).on(plate, { left: x, front: z })
    const wheel = gear(name, { teeth, module, thick: 0.01, bore: module * 1.1, mat }).pin([x, 0.017, z], { by: [0, 0, 0], spin: angle })
    return [pin, wheel]
  }
  const center = seat("sun", 0, 0, sun, turn, brass)
  const wheels = around({ count: idlers, radius: reach }, (at, i, deg) => {
    const meshed = deg + 180 + ((deg - turn) * sun) / planet + 180 / planet
    return seat("planet", at.left, at.front, planet, meshed, copper)
  })
  const screws = around({ count: 6, radius: rim - module }, (at) =>
    cyl("screw", { radius: module * 0.55, height: 0.003, round: 0.001, mat: steel }).on(plate, at))
  return group("gears", [plate, ...center, ...wheels.flat(), ...screws])
}
