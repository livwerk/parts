import { assemble, cyl, group, look } from "livwerk"
import arm from "./arm.js"
import shade from "./shade.js"

export const part = {
  name: "Desk lamp",
  provide: "lighting.desk-lamp",
  params: {
    shoulder: { value: -24, min: -60, max: 40, unit: "deg", note: "First joint" },
    elbow: { value: 96, min: 10, max: 140, unit: "deg", note: "Second joint" },
    tilt: { value: -50, min: -110, max: 0, unit: "deg", note: "Shade angle" },
    lower: { value: 0.3, min: 0.18, max: 0.42, unit: "m", note: "Lower arm length" },
    upper: { value: 0.27, min: 0.18, max: 0.42, unit: "m", note: "Upper arm length" },
    paint: { value: "#c8452f", note: "Paint color" },
  },
}

export default ({ shoulder, elbow, tilt, lower, upper, paint }) => {
  const enamel = look({ color: paint, rough: 0.35, coat: 0.5 })
  const brass = look({ color: "#cc9a55", metal: 1, rough: 0.3 })

  const foot = cyl("foot", { radius: 0.085, height: 0.022, round: 0.008, mat: enamel })
  const pivot = cyl("pivot", { radius: 0.018, height: 0.024, round: 0.002, mat: brass }).lay("front").on(foot, { sink: 0.003 })
  const base = group("base", [foot, pivot])
  const first = arm("lower arm", lower, enamel, brass)
  const second = arm("upper arm", upper, enamel, brass)
  const head = shade(enamel, brass)

  const joint = (name, moving, still, range, value) => ({
    hinge: [moving.axis, still.axis], seat: [moving.root, still.tip], name, range, value,
  })
  return assemble("lamp", [base, first, second, head], [
    joint("shoulder", first.inner("near"), pivot, [-60, 40], shoulder),
    joint("elbow", second.inner("near"), first.inner("far"), [10, 140], elbow),
    joint("tilt", head.inner("collar"), second.inner("far"), [-110, 0], tilt),
  ])
}
