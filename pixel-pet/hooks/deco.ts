import type { Deco, Mood } from '../types'

const B = '#D97757'
const CR = '#ECE6DC'
const MUT = '#9C968C'

const r = (x: number, y: number, w: number, h: number, c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`

const gl = (rows: string[], x: number, y: number, c: string) =>
  rows
    .flatMap((row, j) => [...row].map((ch, i) => (ch === '#' ? r(x + i, y + j, 1, 1, c) : '')))
    .join('')

type Font = Record<string, string[]>

const BOLD: Font = {
  A: ['..##..', '.####.', '.#..#.', '##..##', '######', '##..##', '##..##'],
  N: ['##..##', '###.##', '######', '##.###', '##..##', '##..##', '##..##'],
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'],
  H: ['##..##', '##..##', '##..##', '######', '##..##', '##..##', '##..##'],
  R: ['#####.', '##..##', '##..##', '#####.', '##.##.', '##..##', '##..##'],
  O: ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'],
  P: ['#####.', '##..##', '##..##', '#####.', '##....', '##....', '##....'],
  '\\': ['##...', '##...', '.##..', '.##..', '..##.', '..##.', '...##'],
  C: ['.#####', '##....', '##....', '##....', '##....', '##....', '.#####'],
  L: ['##....', '##....', '##....', '##....', '##....', '##....', '######'],
  W: ['##..##', '##..##', '##..##', '##.###', '######', '###.##', '##..##'],
  D: ['#####.', '##..##', '##..##', '##..##', '##..##', '##..##', '#####.'],
}

const F5: Font = {
  C: ['.####', '#....', '#....', '#....', '.####'],
  L: ['#....', '#....', '#....', '#....', '#####'],
  A: ['.###.', '#...#', '#####', '#...#', '#...#'],
  U: ['#...#', '#...#', '#...#', '#...#', '.###.'],
  D: ['####.', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '####.', '#....', '#####'],
}

const SM: Font = {
  A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'],
  C: ['.##', '#..', '#..', '#..', '.##'], D: ['##.', '#.#', '#.#', '#.#', '##.'],
  E: ['###', '#..', '##.', '#..', '###'], G: ['.##', '#..', '#.#', '#.#', '.##'],
  I: ['###', '.#.', '.#.', '.#.', '###'], L: ['#..', '#..', '#..', '#..', '###'],
  M: ['#.#', '###', '###', '#.#', '#.#'], N: ['#.#', '###', '###', '#.#', '#.#'],
  O: ['.#.', '#.#', '#.#', '#.#', '.#.'], P: ['##.', '#.#', '##.', '#..', '#..'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'],
  T: ['###', '.#.', '.#.', '.#.', '.#.'], U: ['#.#', '#.#', '#.#', '#.#', '###'],
  Y: ['#.#', '#.#', '.#.', '.#.', '.#.'],
}

type Placed = { ch: string; g: string[]; x: number; y: number }

function lay(text: string, x: number, y: number, font: Font, gap = 1): Placed[] {
  const out: Placed[] = []
  let cx = x
  for (const ch of text) {
    const g = font[ch]
    if (!g) { cx += 3; continue }
    out.push({ ch, g, x: cx, y })
    cx += (g[0]?.length ?? 0) + gap
  }
  return out
}

const endOf = (l: Placed[]) => {
  const last = l[l.length - 1]
  return last ? last.x + (last.g[0]?.length ?? 0) : 0
}

const paint = (l: Placed[], c: string, slash?: string) =>
  l.map(p => gl(p.g, p.x, p.y, p.ch === '\\' && slash ? slash : c)).join('')

function logoA(x: number, y: number) {
  const A = ['...##...', '..####..', '..####..', '.##..##.', '.##..##.', '########', '##....##', '##....##', '##....##']
  let slash = ''
  for (let i = 0; i < 9; i++) slash += r(x + 7 + Math.floor((i * 3) / 8), y + i, 2, 1, B)
  return { a: gl(A, x, y, CR), slash }
}

const CSS = `
svg{shape-rendering:crispEdges}
.shine{animation:shine 5s linear infinite}
.cur{animation:cur 1.1s steps(1) infinite}
.ty{opacity:0;animation:ty 10s steps(1) infinite}
.dots rect{animation:dot 1.2s infinite}
.tw{opacity:.2;animation:tw 2.4s steps(1) infinite}
.spin{transform-box:fill-box;transform-origin:50% 50%;animation:spin 6s steps(8) infinite}
.cloud{animation:cloud 22s linear infinite}
.sway{transform-box:fill-box;transform-origin:50% 100%;animation:sway 3s steps(2) infinite}
@keyframes shine{0%{transform:translateX(-10px)}45%,100%{transform:translateX(75px)}}
@keyframes cur{0%{opacity:1}50%{opacity:.15}}
@keyframes ty{0%{opacity:0}1%{opacity:1}80%{opacity:1}81%{opacity:0}}
@keyframes dot{0%,100%{opacity:.2}35%{opacity:1}}
@keyframes tw{0%{opacity:.2}50%{opacity:1}}
@keyframes spin{to{transform:rotate(90deg)}}
@keyframes cloud{0%{transform:translateX(0)}100%{transform:translateX(80px)}}
@keyframes sway{0%{transform:skewX(-6deg)}50%{transform:skewX(6deg)}}
`

const STATUS: Record<Mood, string> = {
  idle: 'ESPERANDO', sleep: 'DURMIENDO', think: 'PENSANDO', read: 'LEYENDO', type: 'TECLEANDO',
  write: 'ESCRIBIENDO', ask: 'PREGUNTANDO', wave: 'SALUDANDO', walk: 'CAMINANDO', jump: 'SALTANDO',
  dance: 'BAILANDO', happy: 'LISTO', sad: 'DETENIDO', error: 'ERROR',
}

const BUSY: Mood[] = ['think', 'read', 'type', 'write', 'ask']

function wordmark(): [string, number] {
  const w = lay('ANTHROP\\C', 3, 12, BOLD)
  const end = endOf(w)
  const body =
    `<defs><clipPath id="k1"><rect x="3" y="12" width="${end - 3}" height="7"/></clipPath></defs>` +
    paint(w, CR, B) +
    `<g clip-path="url(#k1)"><g class="shine">${r(3, 12, 1, 7, 'rgba(255,245,235,.55)')}${r(5, 12, 1, 7, 'rgba(255,245,235,.25)')}</g></g>`
  return [body, end + 4]
}

function typing(): [string, number] {
  const w = lay('ANTHROP\\C', 3, 12, BOLD)
  const end = endOf(w)
  const body =
    w.map((p, i) => `<g class="ty" style="animation-delay:${(i * 0.4).toFixed(1)}s">${gl(p.g, p.x, p.y, p.ch === '\\' ? B : CR)}</g>`).join('') +
    `<g class="cur">${r(end + 2, 18, 4, 1, B)}</g>`
  return [body, end + 8]
}

function star(): [string, number] {
  const s =
    gl(['..#..', '..#..', '#####', '..#..', '..#..'], 0, 0, B) +
    gl(['#...#', '.#.#.', '..#..', '.#.#.', '#...#'], 0, 0, B)
  const w = lay('CLAUDE', 12, 13, F5)
  return [`<g transform="translate(4 13)"><g class="spin">${s}</g></g>` + paint(w, CR), endOf(w) + 4]
}

function habitat(): [string, number] {
  const W = 96
  const G = '#5E9C5A'
  const cactus =
    `<g class="sway">${r(30, 13, 2, 9, G) + r(27, 15, 1, 3, G) + r(28, 17, 2, 1, G) + r(34, 14, 1, 3, G) + r(32, 16, 2, 1, G) + r(30, 13, 1, 9, '#78B873')}</g>`
  const stars = ([[8, 6, 0], [44, 8, 0.8], [70, 5, 1.6], [58, 12, 0.4], [86, 7, 1.2]] as const)
    .map(([x, y, d]) => `<g class="tw" style="animation-delay:${d}s">${r(x, y, 1, 1, '#E8E2D9')}</g>`)
    .join('')
  const body =
    r(0, 22, W, 1, '#3A3936') + stars +
    `<g class="cloud">${r(4, 8, 8, 2, '#4A4945') + r(6, 7, 4, 1, '#4A4945')}</g>` +
    cactus + r(14, 21, 3, 1, '#6B5A4A') + r(15, 20, 1, 1, '#6B5A4A') + r(78, 21, 2, 1, '#6B5A4A')
  return [body, W]
}

function status(mood: Mood): [string, number] {
  const logo = logoA(3, 10)
  const name = lay('CLAWD', 18, 9, BOLD)
  const label = STATUS[mood]
  const text = lay(label, 18, 17, SM)
  const dots = BUSY.includes(mood)
    ? `<g class="dots">${[0, 1, 2].map(k => `<rect x="${endOf(text) + 2 + k * 2}" y="21" width="1" height="1" fill="${MUT}" style="animation-delay:${k * 0.3}s"/>`).join('')}</g>`
    : ''
  return [logo.a + logo.slash + paint(name, B) + paint(text, MUT) + dots, Math.max(endOf(name), endOf(text) + 8) + 4]
}

export const DECOS: Record<Exclude<Deco, 'ninguno'>, string> = {
  wordmark: 'Wordmark ANTHROP\\C',
  estrella: '«Claude» con estrella',
  habitat: 'Mini hábitat',
  estado: 'Logo A\\ + Clawd + estado',
  escribe: 'Wordmark que se escribe',
}

export function deco(kind: Deco, mood: Mood, compact = false): { source: string; width: number } | null {
  if (kind === 'ninguno') return null
  if (compact && kind !== 'habitat') {
    // Phones are too narrow for the wordmark: the A\ logo alone, its slash blinking.
    const logo = logoA(1, 10)
    return {
      source: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 23" width="45.5" height="80"><style>${CSS}</style>${logo.a}<g class="cur">${logo.slash}</g></svg>`,
      width: 45.5,
    }
  }
  const [body, width] =
    kind === 'wordmark' ? wordmark()
    : kind === 'escribe' ? typing()
    : kind === 'estrella' ? star()
    : kind === 'habitat' ? habitat()
    : status(mood)
  return {
    source: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 23" width="${width * 3.5}" height="80"><style>${CSS}</style>${body}</svg>`,
    width: width * 3.5,
  }
}
