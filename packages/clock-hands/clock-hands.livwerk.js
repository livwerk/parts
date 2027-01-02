import { group, look } from 'livwerk'
import { hands } from './hands.js'

export { hands }

export const part = {
  name: 'Celestial clock hands',
  note: 'The sun tells the hours, the moon the minutes, a comet the seconds',
  provide: 'clock.hands',
  params: {
    hour: { value: 10, min: 0, max: 11, step: 1, note: 'Hour' },
    minute: { value: 9, min: 0, max: 59, step: 1, note: 'Minute' },
    second: { value: 36, min: 0, max: 59, step: 1, note: 'Second' },
    metal: { value: '#ffe5a0', role: 'metal', note: 'Metal of all three hands' },
    accent: { value: '#ff5035', role: 'accent', note: 'Needle of the second hand' },
  },
}

export default ({ hour, minute, second, metal, accent }) => {
  const { hour: sun, minute: moon, second: comet } = hands({
    gold: look({ color: metal, metal: 1, rough: 0.16 }),
    amber: look({ color: '#f08a24', metal: 0.3, rough: 0.2, coat: 0.5 }),
    pearl: look({ color: '#fff2d5', rough: 0.24, coat: 0.3 }),
    ruby: look({ color: '#840925', metal: 0.46, rough: 0.13, coat: 0.56 }),
    red: look({ color: accent, rough: 0.28, coat: 0.3 }),
  }, { hour, minute, second, at: [0, 0.14, 0] })
  return group('hands', [sun, moon, comet])
}
