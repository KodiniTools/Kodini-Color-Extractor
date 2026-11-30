/**
 * When page-wide shortcuts must stand back so the browser keeps its own
 * keyboard behaviour. Shared by the extractor and the generator.
 */

const EDITABLE = new Set(['INPUT', 'TEXTAREA'])
const INTERACTIVE = new Set(['BUTTON', 'A', 'SUMMARY', 'SELECT'])

/** True while a modal dialog (contrast check, my palettes …) is open. */
export function dialogOpen(doc: Document = document): boolean {
  return !!doc.querySelector('[aria-modal="true"]')
}

/** True for text fields: every key, Ctrl/Cmd combinations included, belongs to the field. */
export function isEditable(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el || typeof el.tagName !== 'string') return false
  return EDITABLE.has(el.tagName) || el.isContentEditable === true
}

/** True for buttons, links and select lists: arrows, Enter and Space operate them. */
export function isInteractive(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el || typeof el.tagName !== 'string') return false
  return INTERACTIVE.has(el.tagName) || el.getAttribute?.('role') === 'button'
}

/**
 * Whether a shortcut must be skipped. `plainKey` marks shortcuts without
 * Ctrl/Cmd (arrows, Enter, Space), which buttons and links need themselves.
 */
export function skipShortcut(e: KeyboardEvent, plainKey: boolean): boolean {
  if (dialogOpen()) return true
  if (isEditable(e.target)) return true
  return plainKey && isInteractive(e.target)
}
