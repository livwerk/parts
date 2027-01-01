import { ball, both, group, lathe, look, torus, tube } from "livwerk"

export const part = {
  name: "Teapot",
  provide: "tableware.teapot",
  params: {
    belly: { value: 0.082, min: 0.06, max: 0.11, unit: "m", note: "Radius at the widest point" },
    tall: { value: 0.13, min: 0.1, max: 0.17, unit: "m", note: "Body height" },
    neck: { value: 0.038, min: 0.028, max: 0.052, unit: "m", note: "Neck radius" },
    spout: { value: 0.1, min: 0.075, max: 0.13, unit: "m", note: "Spout reach" },
    glaze: { value: "#2f7d7c", note: "Glaze color" },
  },
}

export default ({ belly, tall, neck, spout, glaze }) => {
  const glazed = look({ color: glaze, rough: 0.2, coat: 0.8, on: [
    { noise: 30, color: "#17494f", mix: 0.35 },
    { top: 40, color: "#8ec5b4", mix: 0.35 },
  ] })
  const brass = look({ color: "#cf9f5b", metal: 1, rough: 0.28 })

  const body = lathe("body", { profile: [
    { radius: 0, height: 0 }, { radius: belly * 0.6, height: 0 }, { radius: belly * 0.95, height: tall * 0.22 },
    { radius: belly, height: tall * 0.45 }, { radius: belly * 0.78, height: tall * 0.82 },
    { radius: neck, height: tall }, { radius: 0, height: tall },
  ], curve: true, mat: glazed })
  const lid = lathe("lid", { profile: [
    { radius: 0, height: 0 }, { radius: neck * 1.12, height: 0 }, { radius: neck * 1.08, height: 0.006 },
    { radius: neck * 0.5, height: 0.017 }, { radius: 0, height: 0.02 },
  ], curve: true, mat: glazed }).on(body)
  const knob = ball("knob", { radius: [0.011, 0.009, 0.011] }).look(brass).on(lid)

  const mouth = [-spout - 0.03, tall * 1.02, 0]
  const pour = tube("spout", { path: [body.right.turn({ down: 12 }), [-belly - spout * 0.24, tall * 0.5, 0], [-spout - 0.008, tall * 0.84, 0], mouth], radius: [0.021, 0.017, 0.012, 0.01], mat: glazed })

  const ears = both((side, s) => torus("ear", { radius: 0.008, tube: 0.0026, mat: brass }).lay("front")
    .center([s * (neck * 1.12 + 0.012), tall * 0.985, 0]))
  const handle = tube("handle", { path: [ears.left, [belly * 0.95, tall * 1.45, 0], [0, tall * 1.78, 0], [-belly * 0.95, tall * 1.45, 0], ears.right], radius: 0.0045, mat: look({ color: "#8a5532", rough: 0.6 }) })
  return group("teapot", [body, lid, knob, pour, ears, handle])
}
