import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePaletteStore } from '../stores/palette'

// jsdom never decodes images, so a stand-in Image fails or succeeds on demand.
let decodes = false
class FakeImage {
  width = 0
  height = 0
  crossOrigin = ''
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  set src(_value: string) {
    queueMicrotask(() => (decodes ? this.onload?.() : this.onerror?.()))
  }
}

describe('palette store - openImage', () => {
  const RealImage = globalThis.Image

  beforeEach(() => {
    setActivePinia(createPinia())
    globalThis.Image = FakeImage as unknown as typeof Image
    decodes = false
  })

  afterEach(() => {
    globalThis.Image = RealImage
  })

  it('removes an unreadable image together with the colors of the previous one', async () => {
    const store = usePaletteStore()
    store.setImage('data:image/png;base64,OLD')
    store.colors = [
      { r: 1, g: 2, b: 3, hex: '#010203', hsl: { h: 0, s: 0, l: 0 }, position: { x: 0, y: 0 } },
    ]

    const ok = await store.openImage('data:image/heic;base64,AAAA')

    expect(ok).toBe(false)
    expect(store.currentImage).toBeNull()
    expect(store.colors).toEqual([])
  })

  it('reports an image without pixel size as unreadable', async () => {
    decodes = true // loads, but width and height stay 0
    const store = usePaletteStore()
    expect(await store.openImage('data:image/svg+xml;base64,AAAA')).toBe(false)
    expect(store.currentImage).toBeNull()
  })

  it('starts every new image with neutral adjustments', async () => {
    const store = usePaletteStore()
    store.setImageAdjustment('brightness', 150)
    store.setImageAdjustment('zoom', 200)
    await store.openImage('data:image/png;base64,AAAA')
    expect(store.imageAdjustments.brightness).toBe(100)
    expect(store.imageAdjustments.zoom).toBe(100)
    vi.clearAllTimers()
  })
})
