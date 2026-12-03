// Generates the README images of pixel-pet from the plugin's own drawing code.
// Usage (Node 22.6+): node scripts/render-docs.ts .
// The PNG icon is icon.svg screenshotted at 512×512 by a headless browser.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const repo = process.argv[2]
const src = (f: string) => pathToFileURL(join(repo, 'pixel-pet', 'hooks', f)).href
const { scene, ALT } = await import(src('sprite.ts'))
const { deco } = await import(src('deco.ts'))
const { bonsai, STAGES, STAGE_NAMES } = await import(src('bonsai.ts'))

const out = join(repo, 'docs')
for (const d of ['estados', 'temas', 'bonsai']) mkdirSync(join(out, d), { recursive: true })
const save = (p: string, s: string) => writeFileSync(join(out, p), s + '\n')

const MOODS = ['idle', 'sleep', 'think', 'read', 'type', 'write', 'ask', 'wave', 'walk', 'jump', 'dance', 'happy', 'sad', 'error']
const THEMES = ['wordmark', 'estrella', 'habitat', 'estado', 'escribe']

const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
const img = (svg: string, x: number, y: number, w: number, h: number) =>
  `<image href="${uri(svg)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`

// Each mood, theme and bonsai stage on its own, a dark card behind so it reads on light GitHub too.
const card = (inner: string, w: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w + 16}" height="96" viewBox="0 0 ${w + 16} 96">` +
  `<rect width="100%" height="100%" rx="10" fill="#262624"/>${inner}</svg>`

for (const m of MOODS) save(`estados/${m}.svg`, card(img(scene(m), 8, 8, 224, 80), 224))
for (const t of THEMES) {
  const d = deco(t, 'think')!
  save(`temas/${t}.svg`, card(img(d.source, 8, 8, d.width, 80), d.width))
}
const counts = [0, ...STAGES]
counts.forEach((c, i) => save(`bonsai/${i}.svg`, card(img(bonsai(c), 8, 8, 224, 80), 224)))

// The chat mock-up: the band above the prompt, as in the Claude desktop app (dark theme).
const W = 900
const FONT = `font-family="Segoe UI, system-ui, -apple-system, sans-serif"`
function chat(opts: { theme: string; count: number; moods: [string, string][]; user: string; reply: string }) {
  const bandY = 196
  const d = deco(opts.theme, opts.moods[0][0])
  const n = opts.moods.length
  const per = 2.6
  // Cycle through the moods: each shows for `per` seconds.
  const pets = opts.moods
    .map(([m], i) => {
      const style = n > 1 ? ` style="animation:cy ${n * per}s steps(1) infinite;animation-delay:${i * per - n * per}s;opacity:0"` : ''
      return `<g${style}>${img(scene(m), W - 24 - 224, bandY, 224, 80)}</g>`
    })
    .join('')
  const labels = opts.moods
    .map(([, label], i) => {
      const style = n > 1 ? ` style="animation:cy ${n * per}s steps(1) infinite;animation-delay:${i * per - n * per}s;opacity:0"` : ''
      return `<text x="${W - 24}" y="${bandY - 8}" text-anchor="end" font-size="12" fill="#9C9A92" ${FONT}${style}>${label}</text>`
    })
    .join('')
  const pct = (100 / n).toFixed(3)
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="400" viewBox="0 0 ${W} 400">` +
    `<style>@keyframes cy{0%{opacity:1}${pct}%{opacity:0}100%{opacity:0}}</style>` +
    `<rect width="${W}" height="400" rx="14" fill="#262624"/>` +
    // user message
    `<rect x="${W - 24 - 360}" y="24" width="360" height="44" rx="12" fill="#141413"/>` +
    `<text x="${W - 24 - 344}" y="51" font-size="15" fill="#E8E6DC" ${FONT}>${opts.user}</text>` +
    // assistant reply
    `<text x="24" y="104" font-size="15" fill="#E8E6DC" ${FONT}>${opts.reply}</text>` +
    `<rect x="24" y="122" width="420" height="10" rx="5" fill="#3A3936"/>` +
    `<rect x="24" y="142" width="300" height="10" rx="5" fill="#3A3936"/>` +
    labels +
    // band: bonsai, decoration in the middle, pet
    img(bonsai(opts.count), 24, bandY, 224, 80) +
    (d ? img(d.source, (W - d.width) / 2, bandY, d.width, 80) : '') +
    pets +
    `<rect x="24" y="${bandY + 84}" width="${W - 48}" height="1" fill="#4A4945"/>` +
    // prompt box
    `<rect x="24" y="${bandY + 98}" width="${W - 48}" height="84" rx="14" fill="#30302E" stroke="#4A4945"/>` +
    `<text x="44" y="${bandY + 130}" font-size="15" fill="#8A8880" ${FONT}>Responde a Claude…</text>` +
    `<circle cx="${W - 56}" cy="${bandY + 154}" r="15" fill="#D97757"/>` +
    `<path d="M${W - 56} ${bandY + 162}v-15m-6 6l6-6l6 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</svg>`
  )
}

save(
  'chat.svg',
  chat({
    theme: 'wordmark',
    count: 40,
    user: 'Arregla el test que falla en auth',
    reply: 'Voy a revisar el test y el código que prueba.',
    moods: [
      ['think', 'Pensando'], ['read', 'Leyendo archivos (Read, Grep)'], ['type', 'Ejecutando comandos (Bash)'],
      ['write', 'Editando (Edit, Write)'], ['happy', 'Respuesta lista'], ['sleep', 'Sin actividad: duerme'],
    ],
  }),
)
save(
  'chat-hola.svg',
  chat({
    theme: 'estado',
    count: 60,
    user: '¡hola! ¿bailamos?',
    reply: '¡Hola! Aquí estoy.',
    moods: [['wave', 'Escribiste «hola»'], ['dance', 'Escribiste «baila»'], ['jump', '/pet salta']],
  }),
)

// The plugin icon, drawn to a 512×512 PNG by render-icon.html.
writeFileSync(
  join(out, 'icon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">` +
    `<rect width="512" height="512" rx="96" fill="#262624"/>` +
    // the idle pet's 64×23 scene, its body at x 25..38, y 13..22: zoom on the character
    `<svg x="-752" y="-304" width="2048" height="736" viewBox="0 0 64 23" preserveAspectRatio="xMidYMid meet">` +
    scene('idle').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') +
    `</svg></svg>\n`,
)
console.log('ok', MOODS.length, THEMES.length, counts.length, Object.keys(ALT).length, STAGE_NAMES.length)
