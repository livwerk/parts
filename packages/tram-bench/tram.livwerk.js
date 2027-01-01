import Bench from "@livwerk/bench"
import Loop from "@livwerk/tram-loop"

export const part = {
  name: "Tram bench",
  provide: "seating.bench",
  params: {
    width: { value: 0.88, min: 0.56, max: 1.6, unit: "m", note: "Overall width" },
    timber: { value: "#efc987", role: "wood" },
    edge: { value: "#962d28", role: "accent" },
  },
}

const Tram = Bench.derive({ slots: { support: Loop } })

export default ({ width, timber, edge }) => Tram({ width, timber, edge })
