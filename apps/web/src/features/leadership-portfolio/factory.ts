export const stationPositions = [
  [54, 43],
  [169, 43],
  [284, 43],
  [284, 151],
  [169, 151],
  [54, 151],
]
const stationColors = {
  top: '#697484',
  side: '#36414e',
  front: '#475464',
  dark: '#212832',
}

export function drawFactory(canvas: HTMLCanvasElement, activeStation: number) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = 700 * ratio
  canvas.height = 372 * ratio
  const context = canvas.getContext('2d')
  if (!context) return
  const ctx = context
  ctx.scale(ratio, ratio)
  const c = stationColors
  const project = (x: number, y: number, z = 0) => [
    270 + x - y,
    76 + 0.43 * (x + y) - z,
  ]

  function polygon(
    points: number[][],
    fill: string,
    stroke: string | null = '#343e4a',
    width = 1,
  ) {
    ctx.beginPath()
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.closePath()
    ctx.lineJoin = 'round'
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (stroke) {
      ctx.strokeStyle = stroke
      ctx.lineWidth = width
      ctx.stroke()
    }
  }

  function face(
    points: number[][],
    fill: string,
    stroke?: string | null,
    width?: number,
  ) {
    polygon(
      points.map((point) => project(point[0], point[1], point[2])),
      fill,
      stroke,
      width,
    )
  }

  function line(points: number[][], color: string, width = 1) {
    ctx.beginPath()
    points
      .map((point) => project(point[0], point[1], point[2]))
      .forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.stroke()
  }

  function block(
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
    h: number,
    top = c.top,
    front = c.front,
    side = c.side,
  ) {
    const high = z + h
    face(
      [
        [x, y + d, z],
        [x + w, y + d, z],
        [x + w, y + d, high],
        [x, y + d, high],
      ],
      front,
    )
    face(
      [
        [x + w, y, z],
        [x + w, y + d, z],
        [x + w, y + d, high],
        [x + w, y, high],
      ],
      side,
    )
    face(
      [
        [x, y, high],
        [x + w, y, high],
        [x + w, y + d, high],
        [x, y + d, high],
      ],
      top,
    )
  }

  function boxOnFace(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    color: string,
  ) {
    face(
      [
        [x, y, z],
        [x + w, y, z],
        [x + w, y, z + h],
        [x, y, z + h],
      ],
      color,
      '#647381',
      0.7,
    )
  }

  function marker(x: number, y: number, z: number, r: number, color: string) {
    const [a, b] = project(x, y, z)
    ctx.beginPath()
    ctx.arc(a, b, r, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
  }

  const floorW = 394,
    floorD = 228
  face(
    [
      [0, 0, -17],
      [floorW + 11, 0, -17],
      [floorW + 11, floorD + 11, -17],
      [0, floorD + 11, -17],
    ],
    '#b0aca049',
    null,
  )
  block(0, 0, -13, floorW, floorD, 13, '#d8d9d0', '#697078', '#3e4751')
  for (let x = 12; x < floorW; x += 18)
    line(
      [
        [x, 2, 0.3],
        [x, floorD - 2, 0.3],
      ],
      '#b8bdb9',
      0.6,
    )
  for (let y = 12; y < floorD; y += 18)
    line(
      [
        [2, y, 0.3],
        [floorW - 2, y, 0.3],
      ],
      '#b8bdb9',
      0.6,
    )
  line(
    [
      [7, 7, 1],
      [floorW - 7, 7, 1],
      [floorW - 7, floorD - 7, 1],
      [7, floorD - 7, 1],
      [7, 7, 1],
    ],
    '#7f888a',
  )
  for (const [x, y] of [
    [9, 9],
    [floorW - 9, 9],
    [9, floorD - 9],
    [floorW - 9, floorD - 9],
  ])
    marker(x, y, 1, 2, '#ea5636')

  const route = [
    [20, 68, 2],
    [325, 68, 2],
    [354, 68, 2],
    [354, 176, 2],
    [325, 176, 2],
    [20, 176, 2],
  ]
  line(route, '#75828a', 13)
  line(route, '#aeb8b8', 9)
  line(route, '#576571', 2)
  ctx.setLineDash([3, 8])
  line(route, '#fffaf2', 1.4)
  ctx.setLineDash([])
  line(
    [
      [20, 194, 2],
      [20, 207, 2],
      [368, 207, 2],
      [368, 30, 2],
      [28, 30, 2],
    ],
    '#ac4c35',
    1.4,
  )
  for (const [x, y] of [
    [20, 207],
    [368, 207],
    [368, 30],
    [28, 30],
    [96, 207],
    [209, 207],
    [324, 207],
    [96, 30],
    [209, 30],
    [324, 30],
  ])
    marker(x, y, 3, 2, '#ac4c35')
  for (const y of [68, 176]) {
    for (let x = 26; x < 345; x += 10)
      line(
        [
          [x, y - 5, 2.1],
          [x, y + 5, 2.1],
        ],
        '#616e7a',
        0.6,
      )
  }

  stationPositions
    .map(([x, y], index) => ({ x, y, index }))
    .sort((a, b) => a.x + a.y - b.x - b.y)
    .forEach(({ x, y, index }) => {
      const active = index === activeStation
      const top = active ? '#ef7659' : '#9ba6ac'
      const light = active ? '#ffae93' : '#c3cbd0'
      const signal = active ? '#fa5a38' : '#b5c8cd'
      block(
        x - 5,
        y - 7,
        0,
        88,
        66,
        5,
        active ? '#e88a73' : '#b0b7b5',
        active ? '#a04a36' : '#6e7982',
        active ? '#69362e' : '#57616b',
      )
      block(x, y, 5, 78, 52, 7, top)
      if (active) {
        line(
          [
            [x - 5, y + 59, 5.5],
            [x + 83, y + 59, 5.5],
            [x + 83, y - 7, 5.5],
          ],
          '#a82f19',
          2.7,
        )
      }

      if (index === 0) {
        block(x + 9, y + 7, 12, 20, 36, 27, light)
        block(x + 39, y + 8, 12, 32, 33, 15, top)
        for (let slot = 0; slot < 4; slot++) {
          line(
            [
              [x + 44, y + 12 + slot * 7, 28],
              [x + 66, y + 12 + slot * 7, 28],
            ],
            c.dark,
            1.8,
          )
        }
        boxOnFace(x + 14, y + 43, 29, 9, 5, c.dark)
        marker(x + 19, y + 42, 31, 1.3, signal)
      } else if (index === 1) {
        block(x + 12, y + 8, 12, 50, 33, 12, top)
        block(x + 22, y + 10, 26, 29, 23, 5, light)
        block(x + 58, y + 10, 12, 11, 20, 32, light)
        for (let bar = 0; bar < 5; bar++)
          line(
            [
              [x + 25 + 5 * bar, y + 14, 31.5],
              [x + 25 + 5 * bar, y + 28, 31.5],
            ],
            '#5f706e',
            0.7,
          )
        line(
          [
            [x + 32, y + 30, 32],
            [x + 32, y + 19, 32],
            [x + 45, y + 19, 32],
            [x + 45, y + 15, 32],
          ],
          signal,
          2,
        )
        boxOnFace(x + 18, y + 41, 17, 23, 4, c.dark)
      } else if (index === 2) {
        block(x + 8, y + 8, 12, 22, 23, 8, light)
        block(x + 11, y + 12, 20, 16, 15, 12, top)
        line(
          [
            [x + 20, y + 20, 32],
            [x + 20, y + 20, 54],
            [x + 44, y + 23, 67],
            [x + 57, y + 25, 53],
            [x + 57, y + 25, 45],
          ],
          c.dark,
          11,
        )
        line(
          [
            [x + 20, y + 20, 32],
            [x + 20, y + 20, 54],
            [x + 44, y + 23, 67],
            [x + 57, y + 25, 53],
            [x + 57, y + 25, 45],
          ],
          signal,
          7,
        )
        marker(x + 20, y + 20, 54, 4, c.dark)
        marker(x + 44, y + 23, 67, 4, c.dark)
        line(
          [
            [x + 53, y + 25, 42],
            [x + 57, y + 25, 44],
            [x + 61, y + 25, 42],
          ],
          c.dark,
          2.4,
        )
        block(x + 39, y + 11, 12, 31, 31, 7, light)
        block(x + 47, y + 17, 19, 15, 14, 5, top)
      } else if (index === 3) {
        block(x + 10, y + 7, 12, 57, 36, 12, top)
        block(x + 12, y + 7, 24, 9, 35, 28, light)
        block(x + 57, y + 7, 24, 9, 35, 28, light)
        block(x + 12, y + 12, 52, 54, 9, 7, top)
        block(x + 27, y + 22, 24, 23, 14, 4, light)
        line(
          [
            [x + 38, y + 22, 50],
            [x + 38, y + 22, 35],
          ],
          signal,
          2.5,
        )
        for (let scan = 0; scan < 3; scan++)
          line(
            [
              [x + 31, y + 25 + scan * 3, 28.4],
              [x + 45, y + 25 + scan * 3, 28.4],
            ],
            '#24323d',
            1,
          )
        marker(x + 16, y + 42, 46, 2, signal)
      } else if (index === 4) {
        for (let rack = 0; rack < 3; rack++) {
          const offset = x + 7 + 22 * rack
          block(offset, y + 12, 12, 17, 24, 32, rack === 1 ? light : top)
          for (let shelf = 0; shelf < 4; shelf++) {
            boxOnFace(offset + 2, y + 36, 17 + shelf * 6, 13, 3, c.dark)
            marker(offset + 12, y + 36, 18 + shelf * 6, 1, signal)
          }
        }
        line(
          [
            [x + 16, y + 16, 44.7],
            [x + 62, y + 16, 44.7],
          ],
          signal,
          1.5,
        )
      } else {
        block(x + 12, y + 9, 12, 53, 33, 22, top)
        block(x + 22, y + 15, 34, 37, 21, 6, light)
        face(
          [
            [x + 26, y + 18, 40.5],
            [x + 55, y + 18, 40.5],
            [x + 55, y + 33, 40.5],
            [x + 26, y + 33, 40.5],
          ],
          c.dark,
        )
        line(
          [
            [x + 29, y + 29, 41],
            [x + 36, y + 24, 41],
            [x + 40, y + 27, 41],
            [x + 49, y + 21, 41],
            [x + 52, y + 22, 41],
          ],
          signal,
          2,
        )
        boxOnFace(x + 20, y + 42, 19, 19, 6, c.dark)
      }

      const [tagX, tagY] = project(x + 55, y + 55, 10)
      ctx.fillStyle = active ? '#b6341a' : '#293641'
      ctx.fillRect(tagX - 11, tagY - 10, 22, 17)
      ctx.textAlign = 'center'
      ctx.font = '700 10px monospace'
      ctx.fillStyle = '#fffaf3'
      ctx.fillText(String(index + 1).padStart(2, '0'), tagX, tagY + 2)
    })

  for (let mark = 0; mark < 4; mark++) {
    const x = 106 + mark * 8
    line(
      [
        [x, 229, -3],
        [x + 4, 229, -9],
      ],
      '#d4a764',
      1.6,
    )
  }
  ctx.textAlign = 'left'
  ctx.font = '700 9px monospace'
  ctx.fillStyle = '#555b5c'
  ctx.fillText('SOFTWARE DELIVERY LINE', 22, 348)
  ctx.fillRect(22, 354, 51, 1)
}
