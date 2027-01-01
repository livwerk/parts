import { both, box, corners, group, ribbon, rod, row, tube, wood } from "livwerk"

export const part = {
  name: "Spindle chair",
  provide: "seating.chair",
  params: {
    width: { value: 0.44, min: 0.36, max: 0.6, unit: "m", note: "Seat width" },
    depth: { value: 0.42, min: 0.36, max: 0.5, unit: "m", note: "Seat depth" },
    height: { value: 0.45, min: 0.36, max: 0.7, unit: "m", note: "Seat height" },
    back: { value: 0.46, min: 0.25, max: 0.7, unit: "m", note: "Height of the back" },
    sticks: { value: 7, min: 3, max: 11, step: 1, note: "Spindles in the back" },
    recline: { value: 12, min: 4, max: 20, unit: "deg", note: "How far the back leans" },
    timber: { value: "#8a5f3a", note: "Wood color" },
  },
}

export default ({ width, depth, height, back, sticks, recline, timber }) => {
  const seat = box("seat", { size: [width, 0.034, depth], round: 0.014 }).at([0, height - 0.034, 0])
  const legs = corners("78%", (at, i, side, end) =>
    rod("leg", { radius: 0.013, top: 0.019, height: height - 0.015 })
      .under(seat, { ...at, sink: 0.006, lean: { [side]: -8, [end]: -8 } }))
  const rails = [[0, 3], [1, 2]].map(([a, b]) =>
    tube("rail", { path: [legs[a].along(0.38), legs[b].along(0.38)], radius: 0.009 }))
  const cross = tube("cross", { path: [rails[0].along(0.5), rails[1].along(0.5)], radius: 0.009 })

  const posts = both((side) => rod("post", { radius: 0.013, height: back })
    .on(seat, { [side]: "82%", back: "80%", lean: { back: recline, [side]: 5 } }))
  const crest = ribbon("crest", { path: [posts.left.along(0.97), posts.right.along(0.97)], width: 0.055, thick: 0.017, up: [0, 0.2, 1] })
  const spindles = row({ count: sticks, gap: (width * 0.68) / sticks }, (at) =>
    tube("spindle", { path: [seat.above.slide({ ...at, back: "80%" }), crest.along(0.5 - at.left / (width * 0.95))], radius: 0.0055 }))

  const chair = group("chair", [seat, legs, rails, cross, posts, crest, spindles])
  chair.material = wood({ color: timber })
  return chair
}
