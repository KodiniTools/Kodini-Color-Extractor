/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Etappe 5 des Design-Umbaus: kodini-console-stage5.css überträgt den
 * Konsolen-Look des Bildkonverters auf App, Generator, Galerie, FAQ und die
 * Hauptbuttons der Landingpage. Alle Farben kommen aus den --app-console-*
 * Tokens in main.css.
 */

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const strip = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const read = (file: string) => readFileSync(join(SRC, file), 'utf8')
const mainCss = strip(read('assets/main.css'))
const stage5 = strip(read('assets/kodini-console-stage5.css'))
const faqPage = read('views/FaqPage.vue')
const uploader = read('components/ImageUploader.vue')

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
  const h = hex.replace('#', '')
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h.slice(0, 6)
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

const light = vars(mainCss, ':root')
const darkOnly = vars(mainCss, ":root[data-theme='dark']")
const dark = { ...light, ...darkOnly }
const themes: Array<[string, Record<string, string>]> = [
  ['hell', light],
  ['dunkel', dark],
]

describe('Design Etappe 5 · Einbindung', () => {
  it('lädt die Etappe-5-Datei direkt nach Etappe 4', () => {
    expect(mainCss).toMatch(
      /@import '\.\/kodini-workspace-stage4\.css';\s*@import '\.\/kodini-console-stage5\.css';/
    )
  })

  it('setzt keine festen Farben, nur Tokens', () => {
    expect(stage5).not.toMatch(
      /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(|(?<![\w-])(?:white|black)(?![\w-])/i
    )
  })

  it('definiert jedes verwendete --app-console-* Token im hellen :root', () => {
    const used = [...stage5.matchAll(/var\((--app-console-[\w-]+)\)/g)].map((m) => m[1])
    expect(used.length).toBeGreaterThan(20)
    expect(used.filter((name) => !(name in light))).toEqual([])
  })

  it('überschreibt im Dunkelmodus nur vorhandene Tokens', () => {
    expect(Object.keys(darkOnly).filter((name) => !(name in light))).toEqual([])
  })

  it('gilt für App/Generator, Galerie und FAQ', () => {
    expect(stage5).toMatch(
      /:is\(\.app-page \.app-container, \.gallery-page \.gallery-content, \.faq-page \.faq-console\)/
    )
    expect(faqPage).toMatch(/<main class="faq-console">/)
  })
})

describe('Design Etappe 5 · Kontrast (WCAG 2.1 AA)', () => {
  it.each(themes)('Konsolentext ist auf allen Konsolenflächen lesbar (%s)', (_n, app) => {
    const surfaces = [
      '--app-console-top',
      '--app-console-bottom',
      '--app-console-screen-top',
      '--app-console-screen-bottom',
      '--app-console-lcd',
      '--app-console-btn-top',
      '--app-console-btn-bottom',
      '--app-console-btn-hover-bottom',
      '--app-console-field',
    ]
    for (const surface of surfaces) {
      expect(contrast(app['--app-console-text'], app[surface])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(app['--app-console-muted'], app[surface])).toBeGreaterThanOrEqual(4.5)
    }
    expect(contrast(app['--app-console-gold'], app['--app-console-lcd'])).toBeGreaterThanOrEqual(
      4.5
    )
    expect(
      contrast(app['--app-console-gold'], app['--app-console-active-bg'])
    ).toBeGreaterThanOrEqual(4.5)
  })

  it.each(themes)('Überschriften sind weiss auf dem Navy-Titelschild (%s)', (_n, app) => {
    expect(app['--app-console-plate-text']).toBe('#ffffff')
    for (const plate of ['--app-console-plate-a', '--app-console-plate-b']) {
      expect(contrast(app['--app-console-plate-text'], app[plate])).toBeGreaterThanOrEqual(7)
      expect(contrast(app['--app-console-plate-sub'], app[plate])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(app['--app-console-plate-focus'], app[plate])).toBeGreaterThanOrEqual(3)
    }
    expect(
      contrast(app['--app-console-label-text'], app['--app-console-label-bg'])
    ).toBeGreaterThanOrEqual(4.5)
  })

  it.each(themes)('Fokus und Button-Rahmen erreichen 3:1 (%s)', (_n, app) => {
    for (const surface of [
      '--app-console-bottom',
      '--app-console-lcd',
      '--app-console-screen-bottom',
    ]) {
      expect(contrast(app['--app-console-focus'], app[surface])).toBeGreaterThanOrEqual(3)
    }
    expect(
      contrast(app['--app-console-btn-border'], app['--app-console-screen-bottom'])
    ).toBeGreaterThanOrEqual(3)
  })

  it('heller Goldknopf: im hellen Theme weisse Schrift mit geschlossener dunkler Kontur', () => {
    expect(light['--app-console-on-knob']).toBe('#ffffff')
    const contour = light['--app-console-knob-contour']
    expect(contrast(light['--app-console-on-knob'], contour)).toBeGreaterThanOrEqual(4.5)
    // Acht Richtungen ohne Weichzeichnung: ein deckender Rand um jede Glyphe.
    const shadow = light['--app-console-knob-text-shadow']
    const parts = shadow.split(/,(?![^(]*\))/).map((p) => p.trim())
    expect(parts).toHaveLength(8)
    for (const part of parts)
      expect(part).toMatch(new RegExp(`^-?(?:1px|0) -?(?:1px|0) 0 ${contour}$`))
    expect(light['--app-console-knob-icon-filter']).toContain(contour)
  })

  it('heller Goldknopf: im dunklen Theme dunkle Schrift ohne Kontur, an jedem Stopp lesbar', () => {
    expect(dark['--app-console-knob-text-shadow']).toBe('none')
    for (const stop of [1, 2, 3, 4]) {
      expect(
        contrast(dark['--app-console-on-knob'], dark[`--app-console-knob-${stop}`])
      ).toBeGreaterThanOrEqual(4.5)
      expect(
        contrast(dark['--app-console-on-knob'], dark[`--app-console-knob-hover-${stop}`])
      ).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('legt den Goldknopf auf alle Hauptaktionen, auch auf der Landingpage', () => {
    for (const selector of [
      '.upload-area:not(.processing)',
      '.export-btn-primary',
      '.hero-cta:not(.hero-cta-secondary)',
      '.showcase-cta',
      '.cta-button',
      '.faq-cta-button',
      '.handoff-btn-accept',
    ]) {
      expect(stage5).toContain(selector)
    }
    expect(stage5).toMatch(/:is\(\.app-page, \.gallery-page, \.faq-page, \.landing-page\)/)
    expect(stage5).toMatch(/text-shadow: var\(--app-console-knob-text-shadow\);/)
  })
})

describe('Design Etappe 5 · Bedienbarkeit', () => {
  it('zeigt einen sichtbaren Fokusring in Konsolenfarbe', () => {
    expect(stage5).toMatch(/:focus-visible \{\s*outline: 2px solid var\(--app-console-focus\);/)
  })

  it('berücksichtigt mehr Kontrast und erzwungene Farben', () => {
    expect(stage5).toContain('@media (prefers-contrast: more)')
    expect(stage5).toContain('@media (forced-colors: active)')
  })

  it('macht den Upload per Tastatur erreichbar und benennt ihn', () => {
    expect(uploader).toMatch(/role="button"/)
    expect(uploader).toMatch(/tabindex="0"/)
    expect(uploader).toMatch(/:aria-label="t\('uploadImage'\)"/)
    expect(uploader).toMatch(/@keydown\.enter\.prevent="triggerUpload"/)
    expect(uploader).toMatch(/@keydown\.space\.prevent="triggerUpload"/)
  })

  it('verbindet FAQ-Fragen und Antworten für Screenreader', () => {
    expect(faqPage).toMatch(/:aria-expanded="isOpen\(i\)"/)
    expect(faqPage).toMatch(/:aria-controls="`faq-answer-\$\{i\}`"/)
    expect(faqPage).toMatch(/:id="`faq-answer-\$\{i\}`"/)
  })
})
