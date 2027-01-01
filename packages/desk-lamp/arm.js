import { cyl, group, tube } from "livwerk"

export default (name, long, enamel, brass) => {
  const pin = (id, y) => cyl(id, { radius: 0.014, height: 0.012, round: 0.002, mat: brass }).lay("front").center([0, y, 0])
  const near = pin("near", 0)
  const far = pin("far", long)
  const bar = tube("bar", { path: [near, far], radius: 0.0062, mat: enamel })
  return group(name, [near, far, bar])
}
