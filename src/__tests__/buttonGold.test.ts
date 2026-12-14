/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Gefüllte Goldbuttons sind Hellgold (KodiniTools-Standard, Werte wie
 * Kodinitools-Home #568 und Alarmtool #119):
 * - hell: weisse Schrift mit geschlossener 1-px-Kontur #2a1a04, Rahmen #7a5218
 * - dunkel: Schrift #2a1a04 ohne Kontur
 * Alle Werte stehen als --app-btn-gold-* in main.css.
 */
const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const read = (file: string) => strip(readFileSync(join(SRC, file), 'utf8'))
const mainCss = read('assets/main.css')
const stage1 = read('assets/kodini-layout-stage1.css')
const stage2 = read('assets/kodini-header-stage2.css')
const stage3 = read('assets/kodini-controls-stage3.css')
const stage5 = read('assets/kodini-console-stage5.css')

function vars(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`)
  if (start === -1) throw new Error(`Selector "${selector}" not found`)
  const block = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  const out: Record<string, string> = {}
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].replace(/\s+/g, ' ').trim()
  }
  return out
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

const light = vars(mainCss, ':root')
const dark = { ...light, ...vars(mainCss, ":root[data-theme='dark']") }
const stops = (app: Record<string, string>) =>
  ['', 'hover-', 'active-'].flatMap((state) =>
    [1, 2, 3].map((n) => app[`--app-btn-gold-${state}${n}`])
  )

const BUTTONS = [
  '.upload-area:not(.processing)',
  '.export-btn-primary',
  '.hero-cta:not(.hero-cta-secondary)',
  '.showcase-cta',
  '.cta-button',
  '.faq-cta-button',
  '.handoff-btn-accept',
]

describe('Hellgold-Buttons · Tokens', () => {
  it('übernimmt die Goldstufen aus Home #568 (hell und dunkel)', () => {
    expect(stops(light)).toEqual([
      '#f7e8c9',
      '#ecd6ae',
      '#dcba85',
      '#efdcb6',
      '#e0c290',
      '#d2a96b',
      '#e0c290',
      '#d2a96b',
      '#cc9e5c',
    ])
    expect(stops(dark)).toEqual([
      '#f1deba',
      '#e3c798',
      '#d3ab6f',
      '#e6cca0',
      '#d8b37a',
      '#cc9e5c',
      '#d8b37a',
      '#d0a464',
      '#cc9e5c',
    ])
  })

  it('dunkel: Schrift #2a1a04 ohne Kontur, ≥ 6,8:1 an jeder Stufe', () => {
    expect(dark['--app-btn-gold-text']).toBe('#2a1a04')
    expect(dark['--app-btn-gold-contour']).toBe('none')
    expect(dark['--app-btn-gold-icon-contour']).toBe('none')
    for (const stop of stops(dark)) expect(contrast('#2a1a04', stop)).toBeGreaterThanOrEqual(6.8)
  })

  it('hell: weisse Schrift mit geschlossener 1-px-Kontur #2a1a04', () => {
    expect(light['--app-btn-gold-text']).toBe('#ffffff')
    expect(light['--app-btn-gold-ink']).toBe('#2a1a04')
    const parts = light['--app-btn-gold-contour'].split(/,(?![^(]*\))/).map((p) => p.trim())
    expect(parts).toHaveLength(8)
    const offsets = new Set(parts.map((p) => p.replace(/ 0 #2a1a04$/, '')))
    expect(offsets.size).toBe(8)
    for (const offset of offsets) expect(offset).toMatch(/^-?(?:1px|0) -?(?:1px|0)$/)
    expect(light['--app-btn-gold-icon-contour'].match(/drop-shadow/g)).toHaveLength(4)
    // Kontur gegen jede Goldstufe ≥ 6,8:1, Weiss gegen Kontur 16,8:1.
    for (const stop of stops(light)) expect(contrast('#2a1a04', stop)).toBeGreaterThanOrEqual(6.8)
    expect(contrast('#ffffff', '#2a1a04')).toBeGreaterThanOrEqual(16.8)
  })

  it('hell: Rahmen #7a5218 hebt die Fläche mit ≥ 6,3:1 von hellen Seiten ab (1.4.11)', () => {
    expect(light['--app-btn-gold-border']).toBe('#7a5218')
    for (const page of ['#ffffff', '#fafafa', '#f6f5f1']) {
      expect(contrast('#7a5218', page)).toBeGreaterThanOrEqual(6.3)
    }
    // Konsolenflächen (Etappe 5) sind etwas dunkler: 5,5–6,2:1, weiter klar über 3:1.
    for (const surface of ['#f1efe9', '#ece9e1', '#f5f3ee', '#e9e6de']) {
      expect(contrast('#7a5218', surface)).toBeGreaterThanOrEqual(5.5)
    }
  })

  it('Fokusring erreicht ≥ 3:1 zur Seite in beiden Themes', () => {
    expect(contrast(light['--app-btn-gold-focus'], '#ffffff')).toBeGreaterThanOrEqual(3)
    expect(contrast(light['--app-btn-gold-focus'], '#f1efe9')).toBeGreaterThanOrEqual(3)
    expect(contrast(dark['--app-btn-gold-focus'], '#16181d')).toBeGreaterThanOrEqual(3)
    expect(contrast(dark['--app-btn-gold-focus'], '#0a1324')).toBeGreaterThanOrEqual(3)
  })

  it('kein Dunkelgold-Verlauf mehr in den Tokens', () => {
    expect(mainCss).not.toMatch(/--app-stage1-gold-grad/)
    expect(mainCss).not.toMatch(/#9c6c26|#4a2f0a 100%/)
  })
})

describe('Hellgold-Buttons · Regeln', () => {
  const rule = (css: string, suffix: string) => {
    const start = css.indexOf('.handoff-btn-accept\n  )' + suffix)
    if (start === -1) throw new Error(`Regel ${suffix || '(Ruhe)'} fehlt`)
    return css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  }

  it('Etappe 5 legt Hellgold auf alle gefüllten Goldbuttons', () => {
    for (const selector of BUTTONS) expect(stage5).toContain(selector)
    const base = rule(stage5, '')
    expect(base).toMatch(/min-height: 44px;/)
    expect(base).toMatch(/border: 1px solid var\(--app-btn-gold-border\);/)
    expect(base).toMatch(/background-color: var\(--app-btn-gold-2\);/)
    expect(base).toMatch(
      /linear-gradient\(\s*180deg,\s*var\(--app-btn-gold-1\) 0%,\s*var\(--app-btn-gold-2\) 45%,\s*var\(--app-btn-gold-3\) 100%\s*\)/
    )
    expect(base).toMatch(/color: var\(--app-btn-gold-text\);/)
    expect(base).toMatch(/text-shadow: var\(--app-btn-gold-contour\);/)
  })

  it('hat Hover, Gedrückt, Fokus und Deaktiviert', () => {
    expect(rule(stage5, ':hover')).toMatch(/var\(--app-btn-gold-hover-3\)/)
    expect(rule(stage5, ':active')).toMatch(/var\(--app-btn-gold-active-3\)/)
    expect(rule(stage5, ':focus-visible')).toMatch(
      /outline: 3px solid var\(--app-btn-gold-focus\);\s*outline-offset: 3px;/
    )
    expect(stage5).toMatch(/:is\(:disabled, \[aria-disabled='true'\]\) \{[^}]*text-shadow: none;/)
    expect(stage5).toMatch(/svg \{\s*filter: var\(--app-btn-gold-icon-contour\);/)
  })

  it('schaltet Kontur und Icon-Kontur im Windows-Kontrastmodus ab', () => {
    const forced = stage5.slice(stage5.indexOf('@media (forced-colors: active)'))
    expect(forced).toMatch(/border: 1px solid ButtonText;\s*text-shadow: none;/)
    expect(forced).toMatch(/svg \{\s*filter: none;/)
  })

  it('Etappe 1 und 3 enthalten keine eigene Goldfläche mehr', () => {
    for (const css of [stage1, stage3]) {
      expect(css).not.toMatch(/--app-stage1-gold-grad/)
      expect(css).not.toMatch(/\.export-btn-primary,|\.cta-button\)/)
    }
  })

  it('der aktive Sprachbutton der globalen Navigation ist Hellgold', () => {
    const start = stage2.indexOf('.global-nav-lang-btn.active {')
    const block = stage2.slice(start, stage2.indexOf('}', start))
    expect(block).toMatch(/var\(--app-btn-gold-1\)/)
    expect(block).toMatch(/color: var\(--app-btn-gold-text\) !important;/)
    expect(block).toMatch(/text-shadow: var\(--app-btn-gold-contour\);/)
    expect(stage2).not.toMatch(/--app-stage1-gold-grad/)
  })
})
