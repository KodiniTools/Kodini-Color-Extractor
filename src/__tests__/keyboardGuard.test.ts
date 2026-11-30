import { describe, it, expect, afterEach } from 'vitest'
import { dialogOpen, isEditable, isInteractive, skipShortcut } from '../composables/keyboardGuard'

function keydown(target: HTMLElement, init: KeyboardEventInit = {}): KeyboardEvent {
  const e = new KeyboardEvent('keydown', { bubbles: true, ...init })
  Object.defineProperty(e, 'target', { value: target })
  return e
}

describe('keyboardGuard', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('treats text fields as editable and buttons, links and selects as interactive', () => {
    expect(isEditable(document.createElement('input'))).toBe(true)
    expect(isEditable(document.createElement('textarea'))).toBe(true)
    expect(isEditable(document.createElement('button'))).toBe(false)
    expect(isInteractive(document.createElement('button'))).toBe(true)
    expect(isInteractive(document.createElement('a'))).toBe(true)
    expect(isInteractive(document.createElement('select'))).toBe(true)
    const div = document.createElement('div')
    expect(isInteractive(div)).toBe(false)
    div.setAttribute('role', 'button')
    expect(isInteractive(div)).toBe(true)
  })

  it('leaves arrows, Enter and Space to a focused button or select list', () => {
    const button = document.createElement('button')
    const select = document.createElement('select')
    expect(skipShortcut(keydown(button, { key: 'Enter' }), true)).toBe(true)
    expect(skipShortcut(keydown(select, { key: 'ArrowDown' }), true)).toBe(true)
    // Ctrl/Cmd combinations still work there.
    expect(skipShortcut(keydown(button, { key: 'z', ctrlKey: true }), false)).toBe(false)
    // On the page itself every shortcut applies.
    expect(skipShortcut(keydown(document.body, { key: 'ArrowDown' }), true)).toBe(false)
  })

  it('skips every shortcut in a text field', () => {
    const input = document.createElement('input')
    expect(skipShortcut(keydown(input, { key: 'v', ctrlKey: true }), false)).toBe(true)
  })

  it('skips every shortcut while a modal dialog is open', () => {
    expect(dialogOpen()).toBe(false)
    const dialog = document.createElement('div')
    dialog.setAttribute('aria-modal', 'true')
    document.body.appendChild(dialog)
    expect(dialogOpen()).toBe(true)
    expect(skipShortcut(keydown(document.body, { key: ' ' }), true)).toBe(true)
    expect(skipShortcut(keydown(document.body, { key: 'z', ctrlKey: true }), false)).toBe(true)
  })
})
