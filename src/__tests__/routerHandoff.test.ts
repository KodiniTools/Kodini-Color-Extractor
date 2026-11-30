import { describe, it, expect, beforeEach, vi } from 'vitest'

const payload = () =>
  JSON.stringify({
    version: 1,
    source: 'bildergalerie',
    timestamp: Date.now(),
    images: [{ name: 'a', dataUrl: 'data:image/png;base64,AA', width: 1, height: 1 }],
  })

describe('router - image handoff', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetModules()
    window.history.replaceState({}, '', '/kodini-color-extractor/')
  })

  it('opens the gallery when the page loads with a pending handoff', async () => {
    localStorage.setItem('kodinitools-handoff', payload())
    const { default: router } = await import('../router')
    await router.push('/app')
    expect(router.currentRoute.value.name).toBe('gallery')
  })

  it('does not bend later navigation back to the gallery', async () => {
    localStorage.setItem('kodinitools-handoff', payload())
    const { default: router } = await import('../router')
    await router.push('/app')
    await router.push('/generator')
    expect(router.currentRoute.value.name).toBe('generator')
  })
})
