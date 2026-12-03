import type { Mood } from '../types'

const B = '#D97757'
const S = '#B4573A'
const H = '#EE9C7E'
const E = '#2A1A15'
const GOLD = '#F2C94C'
const MUTED = '#B9B2A8'

const r = (x: number, y: number, w: number, h: number, c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`

const glyph = (rows: string[], x: number, y: number, c: string) =>
  rows
    .flatMap((row, j) => [...row].map((ch, i) => (ch === '#' ? r(x + i, y + j, 1, 1, c) : '')))
    .join('')

const g = (cls: string, body: string, style = '') =>
  `<g class="${cls}"${style ? ` style="${style}"` : ''}>${body}</g>`

const at = (x: number, y: number, body: string) => `<g transform="translate(${x} ${y})">${body}</g>`

const CSS = `
svg{shape-rendering:crispEdges}
.blink{transform-box:fill-box;transform-origin:50% 50%;animation:blink 4.5s infinite}
.bob{animation:bob 1.6s steps(1) infinite}
.bobFast{animation:bob .36s steps(1) infinite}
.breathe{animation:breathe 3s ease-in-out infinite}
.walk{animation:walk 7s linear infinite}
.look{animation:look 7s steps(1) infinite}
.glance{animation:glance 8s steps(1) infinite}
.ponder{animation:ponder 3s steps(1) infinite}
.right{transform:translateX(1px)}
.up{transform:translateY(-1px)}
.legA{animation:leg .36s steps(1) infinite}
.legB{animation:leg .36s steps(1) infinite;animation-delay:-.18s}
.hop{animation:hop 1.1s ease-in-out infinite}
.hopFast{animation:hop .8s ease-in-out infinite}
.shadow{transform-box:fill-box;transform-origin:50% 50%}
.shadowHop{transform-box:fill-box;transform-origin:50% 50%;animation:shadow 1.1s ease-in-out infinite}
.shadowFast{transform-box:fill-box;transform-origin:50% 50%;animation:shadow .8s ease-in-out infinite}
.swapA{animation:swapA .5s steps(1) infinite}
.swapB{animation:swapB .5s steps(1) infinite}
.slowA{animation:swapA .8s steps(1) infinite}
.slowB{animation:swapB .8s steps(1) infinite}
.float{opacity:0;animation:float 3s linear infinite}
.dot{animation:dot 1.2s infinite}
.scan{animation:scan 2s steps(1) infinite}
.scanEyes{animation:scanEyes 2s steps(1) infinite}
.tap{animation:tap .24s steps(1) infinite}
.tapB{animation:tap .24s steps(1) infinite;animation-delay:-.12s}
.cursor{animation:cursor 1s steps(1) infinite}
.grow1,.grow2,.grow3{transform-box:fill-box;transform-origin:0 50%}
.grow1{animation:grow1 3s steps(6) infinite}
.grow2{animation:grow2 3s steps(6) infinite}
.grow3{animation:grow3 3s steps(6) infinite}
.pencil{animation:pencil 3s steps(1) infinite}
.tilt{transform-box:fill-box;transform-origin:50% 100%;animation:tilt 2.4s ease-in-out infinite}
.wobble{transform-box:fill-box;transform-origin:50% 100%;animation:wobble .6s ease-in-out infinite}
.dance{transform-box:fill-box;transform-origin:50% 100%;animation:dance .8s steps(1) infinite}
.orbit{transform-origin:0 0;animation:orbit 1.2s linear infinite}
.tear{animation:tear 1.6s ease-in infinite}
.twinkle{opacity:0;animation:twinkle 1.2s steps(1) infinite}
.sink{transform:translateY(1px)}
@keyframes blink{0%,93%,100%{transform:scaleY(1)}95%,97%{transform:scaleY(.5)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(1px)}}
@keyframes breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(.7px)}}
@keyframes walk{0%{transform:translateX(0)}25%{transform:translateX(14px)}75%{transform:translateX(-14px)}100%{transform:translateX(0)}}
@keyframes look{0%{transform:translateX(1px)}25%{transform:translateX(-1px)}75%{transform:translateX(1px)}}
@keyframes glance{0%{transform:translateX(0)}45%{transform:translateX(-1px)}60%{transform:translateX(1px)}75%{transform:translateX(0)}}
@keyframes ponder{0%{transform:translate(1px,-1px)}50%{transform:translate(-1px,-1px)}}
@keyframes leg{0%{transform:translateY(0)}50%{transform:translateY(-1px)}}
@keyframes hop{0%,100%{transform:translateY(0)}12%{transform:translateY(1px)}45%{transform:translateY(-7px)}80%{transform:translateY(0)}}
@keyframes shadow{0%,100%{transform:scaleX(1)}45%{transform:scaleX(.55)}}
@keyframes swapA{0%{opacity:1}50%{opacity:0}}
@keyframes swapB{0%{opacity:0}50%{opacity:1}}
@keyframes float{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(5px,-9px);opacity:0}}
@keyframes dot{0%,100%{opacity:.2}35%{opacity:1}}
@keyframes scan{0%{transform:translate(0,0)}25%{transform:translate(-1px,1px)}50%{transform:translate(-2px,0)}75%{transform:translate(-1px,-1px)}}
@keyframes scanEyes{0%{transform:translateX(1px)}50%{transform:translateX(0)}}
@keyframes tap{0%{transform:translateY(0)}50%{transform:translateY(1px)}}
@keyframes cursor{0%{opacity:1}50%{opacity:0}}
@keyframes grow1{0%{transform:scaleX(0)}20%,100%{transform:scaleX(1)}}
@keyframes grow2{0%,25%{transform:scaleX(0)}45%,100%{transform:scaleX(1)}}
@keyframes grow3{0%,50%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}
@keyframes pencil{0%{transform:translate(0,0)}7%{transform:translate(2px,0)}14%{transform:translate(4px,0)}20%{transform:translate(6px,0)}25%{transform:translate(0,3px)}32%{transform:translate(2px,3px)}39%{transform:translate(4px,3px)}45%{transform:translate(6px,3px)}50%{transform:translate(0,6px)}57%{transform:translate(2px,6px)}64%{transform:translate(4px,6px)}70%{transform:translate(6px,6px)}}
@keyframes tilt{0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}}
@keyframes wobble{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes dance{0%{transform:skewX(-10deg)}50%{transform:skewX(10deg)}}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes tear{0%{transform:translateY(0);opacity:1}100%{transform:translateY(5px);opacity:0}}
@keyframes twinkle{0%{opacity:0}50%{opacity:1}}
`

type Arm = 'down' | 'up' | 'out' | 'none'
type Eyes = 'open' | 'closed' | 'happy' | 'x' | 'sad'
type Legs = 'stand' | 'walk' | 'none'

type Spec = {
  eyes: Eyes
  eyeCls?: string
  armL: Arm | [Arm, Arm, string, string]
  armR: Arm | [Arm, Arm, string, string]
  legs: Legs
  hop?: string
  bodyCls?: string
  move?: string
  shadow?: string
  dy?: number
  armCls?: [string, string]
  back?: string
  front?: string
}

function armPose(side: 'L' | 'R', pose: Arm): string {
  const x = side === 'L' ? 0 : 11
  if (pose === 'none') return ''
  if (pose === 'down') return r(x, 3, 2, 1, B) + r(x, 4, 2, 1, S)
  if (pose === 'up') return r(x, 0, 2, 3, B) + r(side === 'L' ? 0 : 12, 0, 1, 1, H)
  return side === 'R' ? r(11, 3, 3, 1, B) + r(11, 4, 3, 1, S) : r(-1, 3, 3, 1, B) + r(-1, 4, 3, 1, S)
}

function arm(side: 'L' | 'R', a: Spec['armL'], cls = ''): string {
  if (Array.isArray(a)) return g(a[2], armPose(side, a[0])) + g(a[3], armPose(side, a[1]))
  return cls ? g(cls, armPose(side, a)) : armPose(side, a)
}

function eyes(kind: Eyes): string {
  if (kind === 'open') return g('blink', r(4, 2, 1, 2, E) + r(8, 2, 1, 2, E))
  if (kind === 'closed') return r(3, 3, 2, 1, E) + r(8, 3, 2, 1, E)
  if (kind === 'happy') return glyph(['.#.', '#.#'], 3, 2, E) + glyph(['.#.', '#.#'], 7, 2, E)
  if (kind === 'x') return glyph(['#.#', '.#.', '#.#'], 3, 1, E) + glyph(['#.#', '.#.', '#.#'], 7, 1, E)
  return r(4, 3, 1, 1, E) + r(8, 3, 1, 1, E) + r(3, 2, 2, 1, S) + r(8, 2, 2, 1, S)
}

function legs(kind: Legs): string {
  const leg = (x: number) => r(x, 6, 1, 1, B) + r(x, 7, 1, 1, S)
  if (kind === 'none') return ''
  if (kind === 'stand') return [3, 5, 7, 9].map(leg).join('')
  return g('legA', leg(3) + leg(7)) + g('legB', leg(5) + leg(9))
}

function character(s: Spec): string {
  const body =
    r(2, 1, 9, 5, B) + r(3, 1, 3, 1, H) + r(2, 2, 1, 1, H) + r(10, 2, 1, 3, S) + r(2, 5, 9, 1, S)
  const parts =
    legs(s.legs) +
    arm('L', s.armL, s.armCls?.[0]) +
    arm('R', s.armR, s.armCls?.[1]) +
    body +
    g(s.eyeCls ?? '', eyes(s.eyes))
  const inner = s.bodyCls ? g(s.bodyCls, parts) : parts
  return at(25, 13 + (s.dy ?? 0), inner)
}

const sparkle = (x: number, y: number, delay: number) =>
  g('twinkle', glyph(['.#.', '###', '.#.'], x, y, GOLD), `animation-delay:${delay}s`)

const note = (x: number, y: number, delay: number) =>
  g('float', glyph(['.##', '.#.', '.#.', '##.'], x, y, MUTED), `animation-delay:${delay}s`)

const zz = (x: number, y: number, delay: number) =>
  g('float', glyph(['###', '.#.', '###'], x, y, MUTED), `animation-delay:${delay}s`)

const SPECS: Record<Mood, Spec> = {
  idle: { eyes: 'open', eyeCls: 'glance', armL: 'down', armR: 'down', legs: 'stand', hop: 'bob' },
  sleep: {
    eyes: 'closed', armL: 'down', armR: 'down', legs: 'none', hop: 'breathe', dy: 2,
    front: zz(37, 9, 0) + zz(37, 9, 1) + zz(37, 9, 2),
  },
  think: {
    eyes: 'open', eyeCls: 'ponder', armL: 'down', armR: 'up', legs: 'stand', hop: 'bob',
    front:
      g('dot', r(28, 8, 2, 2, B)) +
      g('dot', r(31, 8, 2, 2, B), 'animation-delay:.3s') +
      g('dot', r(34, 8, 2, 2, B), 'animation-delay:.6s'),
  },
  read: {
    eyes: 'open', eyeCls: 'scanEyes', armL: 'down', armR: 'down', legs: 'stand', hop: 'bob',
    front: g(
      'scan',
      r(39, 10, 3, 3, 'rgba(160,205,255,.45)') +
        r(39, 9, 3, 1, '#8A8178') + r(39, 13, 3, 1, '#8A8178') +
        r(38, 10, 1, 3, '#8A8178') + r(42, 10, 1, 3, '#8A8178') +
        r(40, 10, 1, 1, '#FFFFFF') +
        r(38, 14, 1, 1, '#5A4A3A') + r(37, 15, 1, 1, '#5A4A3A'),
    ),
  },
  type: {
    eyes: 'open', eyeCls: 'right', armL: 'down', armR: 'out', legs: 'stand',
    armCls: ['tap', 'tapB'],
    back:
      r(40, 8, 13, 10, '#3A3A38') + r(41, 9, 11, 8, '#1B1B19') +
      glyph(['#.', '.#', '#.'], 42, 10, '#7FD18B') +
      g('grow1', r(45, 11, 5, 1, '#7FD18B')) +
      g('grow2', r(42, 14, 7, 1, '#9C9C96')) +
      g('cursor', r(42, 16, 2, 1, '#7FD18B')) +
      r(45, 18, 3, 2, '#3A3A38') + r(43, 20, 7, 1, '#3A3A38'),
  },
  write: {
    eyes: 'open', eyeCls: 'right', armL: 'down', armR: 'out', legs: 'stand', hop: 'bob',
    back:
      r(40, 8, 10, 13, '#F3EDE4') + r(49, 9, 1, 12, '#D8D0C4') +
      g('grow1', r(41, 10, 7, 1, '#8A8178')) +
      g('grow2', r(41, 13, 7, 1, '#8A8178')) +
      g('grow3', r(41, 16, 7, 1, '#8A8178')),
    front: g(
      'pencil',
      r(41, 9, 1, 1, '#3A3A38') + r(42, 8, 1, 1, GOLD) + r(43, 7, 1, 1, GOLD) +
        r(44, 6, 1, 1, GOLD) + r(45, 5, 1, 1, '#E58FA0'),
    ),
  },
  ask: {
    eyes: 'open', eyeCls: 'up', armL: 'down', armR: 'down', legs: 'stand', bodyCls: 'tilt',
    front: g('bob', glyph(['###', '..#', '.##', '...', '.#.'], 30, 6, GOLD)),
  },
  wave: {
    eyes: 'happy', armL: 'down', armR: ['up', 'down', 'swapA', 'swapB'], legs: 'stand', hop: 'bob',
    front: sparkle(39, 7, 0) + sparkle(42, 11, 0.6),
  },
  walk: {
    eyes: 'open', eyeCls: 'look', armL: 'down', armR: 'down', legs: 'walk', hop: 'bobFast', move: 'walk',
  },
  jump: {
    eyes: 'open', armL: 'up', armR: 'up', legs: 'stand', hop: 'hop', shadow: 'shadowHop',
  },
  dance: {
    eyes: 'happy', armL: ['up', 'down', 'slowA', 'slowB'], armR: ['down', 'up', 'slowA', 'slowB'],
    legs: 'walk', bodyCls: 'dance',
    front: note(17, 10, 0) + note(43, 8, 1.4),
  },
  happy: {
    eyes: 'happy', armL: 'up', armR: 'up', legs: 'stand', hop: 'hopFast', shadow: 'shadowFast',
    front: sparkle(18, 8, 0) + sparkle(42, 5, 0.4) + sparkle(45, 14, 0.8),
  },
  sad: {
    eyes: 'sad', armL: 'down', armR: 'down', legs: 'stand', bodyCls: 'sink',
    front: g('tear', r(29, 17, 1, 1, '#6FA8DC')),
  },
  error: {
    eyes: 'x', armL: 'down', armR: 'down', legs: 'stand', bodyCls: 'wobble',
    front: at(
      31.5,
      10,
      `<g transform="scale(1 .35)">${g('orbit', r(-8, -1, 2, 2, GOLD) + r(6, -1, 2, 2, GOLD) + r(-1, 6, 2, 2, GOLD))}</g>`,
    ),
  },
}

export const ALT: Record<Mood, string> = {
  idle: 'La mascota de Claude espera tranquila',
  sleep: 'La mascota de Claude duerme',
  think: 'La mascota de Claude está pensando',
  read: 'La mascota de Claude lee con una lupa',
  type: 'La mascota de Claude teclea en una terminal',
  write: 'La mascota de Claude escribe en una hoja',
  ask: 'La mascota de Claude tiene una pregunta',
  wave: 'La mascota de Claude saluda',
  walk: 'La mascota de Claude camina',
  jump: 'La mascota de Claude salta',
  dance: 'La mascota de Claude baila',
  happy: 'La mascota de Claude celebra',
  sad: 'La mascota de Claude está triste',
  error: 'La mascota de Claude está mareada',
}

export function scene(mood: Mood): string {
  const s = SPECS[mood]
  let char = character(s)
  if (s.hop) char = g(s.hop, char)
  const shadow = g(s.shadow ?? 'shadow', r(27, 21, 9, 1, 'rgba(0,0,0,.25)'))
  let actor = shadow + char
  if (s.move) actor = g(s.move, actor)
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 23" width="224" height="80">` +
    `<style>${CSS}</style>${s.back ?? ''}${actor}${s.front ?? ''}</svg>`
  )
}
