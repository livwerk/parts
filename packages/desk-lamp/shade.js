import { ball, cyl, group, lathe } from "livwerk"

export default (enamel, brass) => {
  const collar = cyl("collar", { radius: 0.014, height: 0.012, round: 0.002, mat: brass }).lay("front").center([0, 0, 0])
  const socket = lathe("socket", { profile: [
    { radius: 0, height: -0.05 }, { radius: 0.02, height: -0.05 }, { radius: 0.02, height: -0.03 },
    { radius: 0.0055, height: -0.019 }, { radius: 0.0055, height: -0.01 }, { radius: 0, height: -0.01 },
  ], mat: brass })
  const cone = lathe("shade", { profile: [
    { radius: 0.022, height: -0.03 }, { radius: 0.036, height: -0.044 }, { radius: 0.078, height: -0.13 },
    { radius: 0.0755, height: -0.13 }, { radius: 0.034, height: -0.047 }, { radius: 0.02, height: -0.034 }, { radius: 0.022, height: -0.03 },
  ], mat: enamel })
  const bulb = ball("bulb", { radius: 0.024 }).look({ color: "#fff3da", glow: { color: "#ffdf9e", power: 2 } }).under(socket, { sink: 0.004 })
  return group("head", [collar, socket, cone, bulb])
}
