import { around, cosd, cyl, group, rod, sind, tube, wood } from "livwerk"

export const part = {
  name: "Stool",
  provide: "seating.stool",
  params: {
    height: { value: 0.46, min: 0.3, max: 0.78, unit: "m", note: "Seat height" },
    seat: { value: 0.17, min: 0.13, max: 0.24, unit: "m", note: "Seat radius" },
    count: { value: 3, min: 3, max: 6, step: 1, note: "Number of legs" },
    splay: { value: 9, min: 0, max: 16, unit: "deg", note: "How far the legs lean out" },
    timber: { value: "#c08a55", note: "Wood color" },
  },
}

export default ({ height, seat, count, splay, timber }) => {
  const top = cyl("seat", { radius: seat, height: 0.034, round: 0.012 }).at([0, height - 0.034, 0])
  const legs = around({ count, radius: "66%" }, (at, i, deg) =>
    rod("leg", { radius: 0.013, top: 0.018, height: (height - 0.03) / cosd(splay) })
      .under(top, { ...at, spin: 0, lean: { left: -splay * sind(deg), front: -splay * cosd(deg) }, sink: 0.004 }))
  const rungs = legs.map((leg, i) =>
    tube("rung", { path: [leg.along(0.36), legs[(i + 1) % count].along(0.36)], radius: 0.0085 }))

  const stool = group("stool", [top, ...legs, ...rungs])
  stool.material = wood({ color: timber })
  return stool
}
