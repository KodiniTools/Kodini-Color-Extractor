import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'

const TOOL_URLS = [
  'https://kodinitools.com/collagemaker/',
  'https://kodinitools.com/bilderseriebearbeiten/',
  'https://kodinitools.com/favicon-tool/',
]

async function mountSection(locale?: 'de' | 'en') {
  if (locale) localStorage.setItem('locale', locale)
  const { default: ToolInfoSection } = await import('../components/ToolInfoSection.vue')
  return mount(ToolInfoSection)
}

describe('ToolInfoSection', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
  })

  it('names the tool "Kodini Farbextraktor" in German and uses an h2 under the page h1', async () => {
    const wrapper = await mountSection('de')
    const title = wrapper.get('h2#tool-info-title')
    expect(title.text()).toContain('Kodini Farbextraktor')
    expect(wrapper.get('section').attributes('aria-labelledby')).toBe('tool-info-title')
    expect(wrapper.find('h1').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('Color Extractor')
  })

  it('lists the six real features', async () => {
    const wrapper = await mountSection('de')
    const titles = wrapper.findAll('.tool-info-features h4').map((h) => h.text())
    expect(titles).toEqual([
      'Dominante Farben automatisch ermitteln',
      'Farben pixelgenau wählen',
      'Farbcodes mit einem Klick kopieren',
      'Palette exportieren',
      'Bild vorbereiten',
      'Palette prüfen und weiterverwenden',
    ])
  })

  it('explains HEX, RGB and HSL as a description list', async () => {
    const wrapper = await mountSection('de')
    expect(wrapper.findAll('dl dt').map((dt) => dt.text())).toEqual(['HEX', 'RGB', 'HSL'])
    expect(wrapper.findAll('dl dd')).toHaveLength(3)
  })

  it('states that images are processed locally via the HTML5 canvas and not uploaded', async () => {
    const wrapper = await mountSection('de')
    const privacy = wrapper.get('.tool-info-privacy').text()
    expect(privacy).toContain('lokal')
    expect(privacy).toContain('HTML5-Canvas')
    expect(privacy).toContain('keine Bilder auf einen Server hochgeladen')
  })

  it('links the collage, batch and favicon tools in German without a language parameter', async () => {
    const wrapper = await mountSection('de')
    const links = wrapper.findAll('a.tool-info-link')
    expect(links.map((a) => a.attributes('href'))).toEqual(TOOL_URLS)
    expect(links.map((a) => a.text())).toEqual([
      expect.stringContaining('Fotocollage'),
      expect.stringContaining('Bilderserie bearbeiten'),
      expect.stringContaining('Favicon-Generator'),
    ])
  })

  it('links the English pages with ?lang=en and uses English texts', async () => {
    const wrapper = await mountSection('en')
    const hrefs = wrapper.findAll('a.tool-info-link').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(TOOL_URLS.map((url) => `${url}?lang=en`))
    expect(wrapper.get('h2').text()).toContain('Kodini Color Extractor')
  })
})
