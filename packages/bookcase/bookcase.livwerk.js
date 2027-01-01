import { both, box, group, lerp, rand, scene, wood } from "livwerk"

export const part = {
  name: "Bookcase",
  provide: "storage.bookcase",
  params: {
    width: { value: 0.8, min: 0.4, max: 1.6, unit: "m", note: "Overall width" },
    height: { value: 1.1, min: 0.6, max: 2.1, unit: "m", note: "Overall height" },
    shelves: { value: 3, min: 2, max: 6, step: 1, note: "Number of bays" },
    fill: { value: 0.8, min: 0, max: 1, note: "How full the shelves are" },
    seed: { value: 4, min: 1, max: 99, step: 1, note: "Another number, other books" },
    timber: { value: "#a87546", note: "Wood color" },
  },
}

export default ({ width, height, shelves, fill, seed, timber }) => {
  const depth = 0.26, board = 0.02
  const covers = ["#8c2f2b", "#23395b", "#2f5d50", "#e3d5b8", "#c9812f", "#6b4a5e", "#8f9a94"]

  const sides = both((side, s) => box("side", { size: [board, height, depth] }).at([s * (width - board) / 2, 0, 0]))
  const inside = scene.between(sides.left.right, sides.right.left)
  const plinth = 0.07
  const open = inside.inset({ back: 0.006 })
  const bays = open.inset({ bottom: plinth }).split({ along: "up", count: shelves, gap: board })
  const slab = (name, room) => room.fit(box(name, { size: room.size }))
  const boards = [
    slab("bottom", open.inset({ bottom: plinth - board }).face("bottom", board)),
    ...bays.gaps.map((gap) => slab("shelf", gap)),
  ]
  const top = box("top", { size: [width + 0.02, board, depth + 0.01] }).at([0, height, 0])
  const back = slab("back", inside.inset({ bottom: plinth }).face("back", 0.006))
  const frame = group("case", [sides, boards, top, back])
  frame.material = wood({ color: timber })

  const books = []

  let n = seed * 1000
  for (const bay of bays) {
    const floor = bay.center[1] - bay.height / 2
    let x = bay.width / 2
    const end = x - bay.width * fill * lerp(0.75, 1, rand(n++))
    while (x > end + 0.05) {
      const thick = lerp(0.016, 0.042, rand(n++))
      const tall = bay.height * lerp(0.6, 0.9, rand(n++))
      const deep = lerp(0.14, 0.19, rand(n++))
      books.push(box("book", { size: [thick, tall, deep], round: 0.003 })
        .look({ color: covers[Math.floor(rand(n++) * covers.length)], rough: 0.7 })
        .at([x - thick / 2, floor, 0.02]))
      x -= thick + 0.001
    }
  }
  return group("bookcase", [frame, ...books])
}
