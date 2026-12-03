import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Deco, Gesture, Mood } from '../types'
import { STAGE_NAMES, STAGES, bonsai, stageOf } from './bonsai'
import { DECOS, deco } from './deco'
import { ALT, scene } from './sprite'

const bonsaiA = atom({ plugin: 'pixel-pet', key: 'bonsai' } as const, 0)
const BONSAI_KEY = 'pixel-pet.bonsai'

const base = atom({ plugin: 'pixel-pet', key: 'base' } as const, 'idle' as Mood)
const gesture = atom({ plugin: 'pixel-pet', key: 'gesture' } as const, null as Gesture | null)
const lastActive = atom({ plugin: 'pixel-pet', key: 'lastActive' } as const, 0)
const layoutA = atom({ plugin: 'pixel-pet', key: 'layout' } as const, '' as string)
const decoA = atom({ plugin: 'pixel-pet', key: 'deco' } as const, 'wordmark' as Deco)

const DECO_KEY = 'pixel-pet.deco'
const DECO_NAMES = [...Object.keys(DECOS), 'ninguno'] as Deco[]

const SLEEP_AFTER_MS = 90_000

const KEYWORDS: [RegExp, Mood, number][] = [
  [/\b(hola|hello|hi|hey|saluda|saludo|buen[oa]s)\b/i, 'wave', 3000],
  [/\b(camina|caminar|walk|pasea)\b/i, 'walk', 7000],
  [/\b(salta|saltar|jump)\b/i, 'jump', 3300],
  [/\b(baila|bailar|dance)\b/i, 'dance', 4800],
  [/\b(gracias|thanks|genial|perfecto|excelente)\b/i, 'happy', 2700],
  [/\b(duerme|dormir|sleep)\b/i, 'sleep', 5000],
]

const COMMAND_MOODS: Record<string, Mood> = {
  saluda: 'wave', camina: 'walk', salta: 'jump', baila: 'dance', duerme: 'sleep',
  piensa: 'think', celebra: 'happy', lee: 'read', teclea: 'type', escribe: 'write',
  pregunta: 'ask', mareo: 'error', triste: 'sad',
  wave: 'wave', walk: 'walk', jump: 'jump', dance: 'dance', sleep: 'sleep',
  think: 'think', celebrate: 'happy', read: 'read', type: 'type', write: 'write',
  ask: 'ask', dizzy: 'error', sad: 'sad',
}

const OLD_PANE = 'pixel-pet'


function moodForTool(tool: string): Mood {
  if (/^(Read|Grep|Glob|WebFetch|WebSearch|ToolSearch|LS)$/.test(tool) || /read|search|find|list|get/i.test(tool)) return 'read'
  if (/^(Bash|PowerShell|Monitor)$/.test(tool)) return 'type'
  if (/^(Edit|Write|NotebookEdit|MultiEdit)$/.test(tool)) return 'write'
  if (/^(AskUserQuestion|ExitPlanMode|EnterPlanMode)$/.test(tool)) return 'ask'
  return 'think'
}

/**
 * Size of the band for the surface that draws it. The full band is ~660 px wide
 * (bonsai 224 + center ~215 + pet 224): fine on the desktop app, too wide for the
 * editor's side panel (it wrapped to two rows) and for phones.
 */
export function layoutFor(surface: string, columns: number): { k: number; compact: boolean; name: string } {
  if (surface === 'mobile') return { k: 0.55, compact: true, name: 'mobile' }
  if (surface === 'vscode') {
    // The side panel is narrow and its width varies: shrink the art, and below ~50 cells use the logo-only center.
    if (columns > 0 && columns < 50) return { k: 0.5, compact: true, name: 'vscode-estrecho' }
    return { k: 0.7, compact: false, name: 'vscode' }
  }
  return { k: 1, compact: false, name: surface }
}

let nextId = 1

async function play($: EngineInterface, mood: Mood, ms: number) {
  const id = nextId++
  await update($, gesture, () => ({ mood, id }))
  $.clock.after(ms, () => {
    void (async () => {
      const cur = await read($, gesture)
      if (cur?.id === id) await update($, gesture, () => null)
    })()
  })
}

async function touch($: EngineInterface) {
  const now = await $.clock.now()
  await update($, lastActive, () => now)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'pet',
      description: 'Mascota: /pet saluda|camina|salta|baila|duerme… · /pet tema wordmark|escribe|estrella|estado|habitat|ninguno · /pet bonsai · /pet info',
    })
    await update($, base, () => 'idle')
    try {
      const saved = await $.store.get(DECO_KEY)
      if (typeof saved === 'string' && DECO_NAMES.includes(saved as Deco)) {
        await update($, decoA, () => saved as Deco)
      }
      const grown = await $.store.get(BONSAI_KEY)
      if (typeof grown === 'number') await update($, bonsaiA, () => grown)
    } catch {}
    await touch($)
    await play($, 'wave', 3000)
    void $.ui.close({ id: OLD_PANE }).catch(() => {})
    $.clock.every(15_000, () => {
      void (async () => {
        const now = await $.clock.now()
        const last = await read($, lastActive)
        const b = await read($, base)
        if (b === 'idle' && now - last > SLEEP_AFTER_MS) await update($, base, () => 'sleep')
      })()
    })
    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => {
    const [word = '', arg = ''] = e.args.trim().toLowerCase().split(/\s+/)
    if (word === 'info') {
      return { text: `🐾 Pixel Pet · ${(await read($, layoutA)) || 'aún no se ha dibujado (la superficie no muestra la banda)'}` }
    }
    if (word === 'bonsai' || word === 'bonsái') {
      if (arg === 'reiniciar' || arg === 'reset') {
        await update($, bonsaiA, () => 0)
        await $.store.set(BONSAI_KEY, 0)
        return { text: '🌱 Bonsái replantado: vuelve a ser una maceta.' }
      }
      const count = await read($, bonsaiA)
      const stage = stageOf(count)
      const nextNeed = STAGES[stage]
      const rest = nextNeed === undefined ? '¡ya está en flor!' : `faltan ${nextNeed - count} respuestas para la siguiente etapa`
      return { text: `🌳 Bonsái: ${STAGE_NAMES[stage]} (etapa ${stage}/5), ${count} respuestas, ${rest}. /pet bonsai reiniciar lo replanta.` }
    }
    if (word === 'tema' || word === 'theme') {
      const pick = arg.normalize('NFD').replace(/[̀-ͯ]/g, '') as Deco
      if (!DECO_NAMES.includes(pick)) {
        const list = DECO_NAMES.map(n => `${n}${n in DECOS ? ` (${DECOS[n as keyof typeof DECOS]})` : ''}`).join(' · ')
        return { text: `Temas: ${list}. Uso: /pet tema <nombre>. Actual: ${await read($, decoA)}` }
      }
      await update($, decoA, () => pick)
      await $.store.set(DECO_KEY, pick)
      return { text: `🐾 Tema: ${pick === 'ninguno' ? 'sin decoración' : DECOS[pick]}` }
    }
    const mood = COMMAND_MOODS[word]
    if (!mood) {
      return { text: `Prueba con: /pet ${Object.keys(COMMAND_MOODS).join(' | ')}` }
    }
    await touch($)
    if (mood === 'sleep') {
      await update($, gesture, () => null)
      await update($, base, () => 'sleep')
    } else {
      if ((await read($, base)) === 'sleep') await update($, base, () => 'idle')
      await play($, mood, mood === 'walk' ? 7000 : 4000)
    }
    return { text: `🐾 ${ALT[mood]}` }
  })

  on('prompt.submit', async ($, e, next) => {
    if (!e.isMeta && !e.command) {
      try {
        await touch($)
        await update($, base, () => 'think')
        const hit = KEYWORDS.find(([re]) => re.test(e.text))
        if (hit) await play($, hit[1], hit[2])
      } catch {}
    }
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const tool = String(e.tool)
    if (tool === 'mcp__ccd_turn__update_plan' || tool === 'mcp__ccd_turn__wrap_up') return next(e)
    try {
      await update($, base, () => moodForTool(tool))
    } catch {}
    const result = await next(e)
    try {
      await update($, base, () => 'think')
      if ('isError' in result && result.isError) await play($, 'error', 2400)
    } catch {}
    return result
  })

  on('turn.complete', async ($, e, next) => {
    await touch($)
    await update($, base, () => 'idle')
    if (e.reason === 'answer') {
      await play($, 'happy', 2700)
      try {
        const before = await read($, bonsaiA)
        const after = before + 1
        await update($, bonsaiA, () => after)
        await $.store.set(BONSAI_KEY, after)
        if (stageOf(after) > stageOf(before)) $.ui.toast(`🌱 El bonsái creció: ${STAGE_NAMES[stageOf(after)]}`)
      } catch {}
    }
    else if (e.reason === 'aborted') await play($, 'sad', 3000)
    else await play($, 'error', 3000)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.surface === 'terminal' || e.props.hasSurvey) return next(e)

    const g = await read($, gesture)
    let mood: Mood = g?.mood ?? (await read($, base))
    if (!g && e.props.isWorking && (mood === 'idle' || mood === 'sleep')) mood = 'think'
    const { Box, Svg } = $.ui.resolve(e)

    const kind = await read($, decoA)
    const { k, compact, name } = layoutFor(e.surface, e.viewport?.columns ?? 0)
    const info = `${name} · viewport ${e.viewport?.columns ?? '?'} celdas · banda ${e.props.bodyColumns ?? '?'} celdas · k=${k}`
    if ((await read($, layoutA)) !== info) void update($, layoutA, () => info)
    const left = deco(kind, mood, compact)
    const withTree = kind !== 'habitat'
    const count = await read($, bonsaiA)

    return (
      <Box flexDirection="column" flexGrow={1}>
        <Box justifyContent="space-between" alignItems="flex-end" flexGrow={1} flexWrap="nowrap">
          {withTree ? <Svg source={bonsai(count)} alt={`Bonsái: ${STAGE_NAMES[stageOf(count)]}`} width={224 * k} height={80 * k} /> : null}
          {left ? <Svg source={left.source} alt="Decoración de la mascota" width={left.width * k} height={80 * k} /> : null}
          <Svg source={scene(mood)} alt={ALT[mood]} width={224 * k} height={80 * k} />
        </Box>
        <Svg source={DIVIDER} alt="Separador" height={2} />
      </Box>
    )
  })

  // Our row first, above other plugins' rows (ponytail's).
  on('ui.render', { component: 'AbovePromptList' }, ($, e, next) => {
    const mine = (p: string) => p.startsWith('pixel-pet')
    const rows = [...e.props.rows.filter(r => mine(r.plugin)), ...e.props.rows.filter(r => !mine(r.plugin))]
    return next({ ...e, props: { ...e.props, rows } })
  })
}

const DIVIDER =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 2" width="2000" height="2" preserveAspectRatio="none"><rect width="2000" height="1" fill="#4A4945"/></svg>'
