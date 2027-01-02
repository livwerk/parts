import { ball, cyl, group } from 'livwerk'
import sun from './sun.js'
import moon from './moon.js'
import comet from './comet.js'

export function hands(looks, { hour, minute, second = 0, at = [0, 0, 0] }) {
  const hand = (name, parts, turn, level, radius) => {
    const collet = cyl('collet', { radius, height: 0.0034, round: 0.0006, mat: looks.gold }).lay('front').center([0, 0, 0.0017])
    return group(name, [collet, ...parts], { spots: { axis: collet.axis } })
      .pin([at[0], at[1], at[2] + level], { by: [0, 0, 0], lean: { right: turn }, float: true })
  }
  const jewel = ball('pivot', { radius: [0.0046, 0.0046, 0.0026], mat: looks.ruby }).center([0, 0, 0.0034])
  return {
    hour: hand('Hour', sun(looks), hour * 30 + minute / 2, 0, 0.0086),
    minute: hand('Minute', moon(looks), minute * 6, 0.005, 0.0074),
    second: hand('Second', [jewel, ...comet(looks)], second * 6, 0.0084, 0.0062),
  }
}
