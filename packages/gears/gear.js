import { cosd, sind, slab } from "livwerk"

export default (name, { teeth, module, thick, bore, mat }) => {
  const pitch = (module * teeth) / 2
  const tooth = [[-0.27, -1.15], [-0.15, 0.95], [0.15, 0.95], [0.27, -1.15]]
  const outline = Array.from({ length: teeth }, (_, i) => tooth.map(([step, out]) => {
    const a = ((i + step) * 360) / teeth
    return [(pitch + out * module) * sind(a), (pitch + out * module) * cosd(a)]
  })).flat()
  const circle = (x, y, r) => Array.from({ length: 24 }, (_, k) => [x + r * cosd(k * 15), y + r * sind(k * 15)])
  const windows = teeth < 14 ? [] : Array.from({ length: 5 }, (_, i) =>
    circle(pitch * 0.55 * sind(i * 72), pitch * 0.55 * cosd(i * 72), pitch * 0.17))
  return slab(name, { outline, depth: thick, round: 0.0006, holes: [circle(0, 0, bore + 0.0002), ...windows], mat })
}
