import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import { contrast, formatColor, parseCssColor, readableOn } from './color.ts'
import { parseFence } from './fence.ts'
import { rewriteSelector } from './force-state.ts'
import { separateTags } from './separate-tags.ts'
import { matchNames, parsePalette, parseTokens } from './theme-source.ts'

const theme = (file: string) =>
  fs.readFileSync(new URL(`../../../packages/themes/src/modern/${file}`, import.meta.url), 'utf8')

test('reads fence options', () => {
  const fence = parseFence('tsx title="app.tsx" {2,4-6}')
  assert.equal(fence.lang, 'tsx')
  assert.equal(fence.title, 'app.tsx')
  assert.deepEqual([...fence.lines], [2, 4, 5, 6])
  assert.deepEqual(parseFence(), { lang: '', title: '', lines: new Set() })
})

test('rewrites pseudo-classes once and leaves :focus-within alone', () => {
  const forced = "&:where(:is(:hover, [data-force~='hover']))"
  assert.equal(rewriteSelector('&:where(:hover)'), forced)
  assert.equal(rewriteSelector(forced), forced)
  assert.equal(
    rewriteSelector('a:focus-visible'),
    "a:is(:focus-visible, [data-force~='focus-visible'])",
  )
  assert.equal(rewriteSelector('a:focus-within'), 'a:focus-within')
})

test('reads theme tokens with their comments', () => {
  const tokens = parseTokens(theme('tokens.css'))
  const layer = tokens.get('color-background-layer-0')!
  assert.equal(layer.value, 'var(--color-stone-neutral-900)')
  assert.equal(layer.purpose, 'Page plane, and the root surface.')
  assert.match(layer.usedBy, /^the document root/)
  // The default density comes before the sm and lg overrides.
  assert.equal(tokens.get('size-row-min')!.value, '2.25rem')
  for (const token of tokens.values()) assert.ok(token.purpose, `${token.name} has no comment`)
})

test('groups the palette by family', () => {
  const palette = parsePalette(theme('colors.css'))
  assert.equal(palette.get('stone-neutral')!.length, 32)
  assert.deepEqual(palette.get('info')![0], { name: 'color-info-25', step: '25', value: '#f5f3f8' })
})

test('matches names with wildcards', () => {
  const names = ['color-text-info', 'color-text-link', 'space-unit']
  assert.deepEqual(matchNames(names, '--color-*'), ['color-text-info', 'color-text-link'])
  assert.deepEqual(matchNames(names, 'space-unit *-link'), ['color-text-link', 'space-unit'])
})

test('converts colors', () => {
  const red = parseCssColor('#ff7b6a')!
  assert.equal(formatColor(red, 'HEX'), '#ff7b6a')
  assert.equal(formatColor(red, 'RGB'), 'rgb(255 123 106)')
  assert.equal(formatColor(red, 'HSL'), 'hsl(6.8 100% 70.8%)')
  // Chromium computes oklch(0.733077 0.164209 29.1332) for this color.
  assert.equal(formatColor(red, 'OKLCH'), 'oklch(0.733 0.164 29.1)')
  assert.equal(formatColor(parseCssColor('#808080')!, 'OKLCH'), 'oklch(0.6 0 0)')
  const tint = parseCssColor('color(srgb 0.960784 0.956863 0.952941 / 0.06)')!
  assert.equal(formatColor(tint, 'RGB'), 'rgb(245 244 243 / 0.06)')
  assert.equal(parseCssColor('none'), undefined)
})

test('separates container tags outside fences', () => {
  assert.equal(separateTags('<compare>\n<do>\nText'), '\n<compare>\n\n\n<do>\n\nText')
  const fenced = '````md\n<do>\n```\n<dont>\n````'
  assert.equal(separateTags(fenced), fenced)
  assert.equal(separateTags('<card title="A">\nText\n</card>'), '<card title="A">\nText\n</card>')
})

test('measures contrast', () => {
  const [black, white] = [parseCssColor('#000000')!, parseCssColor('#ffffff')!]
  assert.equal(contrast(black, white), 21)
  assert.equal(contrast([0, 0, 0, 0], white), 1)
  assert.equal(readableOn(white), '#000')
})
