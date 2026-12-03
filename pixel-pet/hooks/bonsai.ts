const G = '#5E9C5A'
const GL = '#78B873'
const GD = '#467A43'
const TR = '#7A5236'
const TRL = '#946A48'
const PINK = '#F4A6C0'

const r = (x: number, y: number, w: number, h: number, c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`

/** Responses needed to reach each stage, 1 through 5. */
export const STAGES = [1, 5, 15, 35, 60]

export function stageOf(count: number): number {
  let s = 0
  for (const need of STAGES) if (count >= need) s++
  return s
}

export const STAGE_NAMES = ['maceta', 'brote', 'arbolito', 'copa', 'bonsái frondoso', 'bonsái en flor']

const CSS = `
svg{shape-rendering:crispEdges}
.sway{transform-box:fill-box;transform-origin:50% 100%;animation:sway 3s steps(2) infinite}
.petal{opacity:0;animation:petal 4s linear infinite}
@keyframes sway{0%{transform:skewX(-3deg)}50%{transform:skewX(3deg)}}
@keyframes petal{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(4px,9px);opacity:0}}
`

function tree(n: number): string {
  let s = r(2, 13, 12, 3, '#4F6283') + r(1, 12, 14, 1, '#6F84A8') + r(3, 15, 1, 1, '#3E4E6B') + r(12, 15, 1, 1, '#3E4E6B')
  s += r(2, 12, 12, 1, '#5A4334')
  if (n === 0) return s
  if (n === 1) return s + r(8, 10, 1, 2, TR) + r(9, 9, 1, 1, G) + r(7, 9, 1, 1, GL)
  s += r(7, 8, 2, 4, TR) + r(8, 7, 1, 1, TR)
  if (n >= 3) s += r(6, 9, 1, 3, TR) + r(5, 9, 1, 1, TR) + r(9, 6, 1, 1, TR) + r(10, 5, 1, 1, TR)
  if (n >= 4) s += r(4, 8, 1, 1, TRL) + r(11, 4, 1, 1, TR)
  let f = r(7, 4, 5, 3, G) + r(8, 3, 3, 1, GL)
  if (n >= 3) f += r(2, 6, 5, 2, G) + r(3, 5, 3, 1, GL) + r(10, 3, 4, 2, GD)
  if (n >= 4) f += r(5, 1, 6, 2, G) + r(6, 0, 4, 1, GL) + r(1, 5, 2, 1, GD) + r(12, 2, 3, 1, G)
  if (n === 5) {
    f += ([[3, 5], [9, 3], [12, 2], [6, 0], [8, 1], [11, 4], [2, 6]] as const).map(([a, b]) => r(a, b, 1, 1, PINK)).join('')
    f += [0, 1.3, 2.6].map((d, i) => `<g class="petal" style="animation-delay:${d}s">${r(5 + i * 3, 4 + i, 1, 1, PINK)}</g>`).join('')
  }
  return s + `<g class="sway">${f}</g>`
}

/** The bonsai at the left of the band: the pet's width, scale and ground line. */
export function bonsai(count: number): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 23" width="224" height="80">` +
    `<style>${CSS}</style><g transform="translate(6 6)">${tree(stageOf(count))}</g></svg>`
  )
}
