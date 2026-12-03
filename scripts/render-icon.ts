// Draws docs/icon.svg (written by render-docs.ts) to the plugin's 512×512 PNG icon.
// Needs Playwright with Chromium: npm i -D playwright && npx playwright install chromium
// Usage (Node 22.6+): node scripts/render-icon.ts .
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const repo = resolve(process.argv[2] ?? '.')
const { chromium } = createRequire(join(repo, 'package.json'))('playwright')
const svg = readFileSync(join(repo, 'docs', 'icon.svg'), 'utf8')

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 })
await page.setContent(`<style>html,body{margin:0;background:transparent}</style>${svg}`)
await page.locator('svg').first().screenshot({ path: join(repo, 'pixel-pet', '.claude-plugin', 'icon.png'), omitBackground: true, animations: 'disabled' })
await browser.close()
console.log('ok icon.png')
