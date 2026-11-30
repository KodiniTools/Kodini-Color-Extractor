import { onMounted, onUnmounted } from 'vue'
import { usePaletteStore } from '../stores/palette'
import { useToast } from './useToast'
import { useI18n } from './useI18n'
import { useImageLoader } from './useImageLoader'
import { skipShortcut } from './keyboardGuard'

export function useKeyboard() {
  const store = usePaletteStore()
  const toast = useToast()
  const { t } = useI18n()
  const { openFile } = useImageLoader()

  async function handleKeydown(e: KeyboardEvent) {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
    const modKey = isMac ? e.metaKey : e.ctrlKey

    // Form fields, buttons/links (for plain keys) and open dialogs keep
    // their own keyboard behaviour.
    const plainKey = !modKey
    if (skipShortcut(e, plainKey)) return

    // Ctrl/Cmd + C - Copy selected color
    if (modKey && e.key === 'c' && !e.shiftKey) {
      // Selected page text is copied as usual.
      const textSelected = !!window.getSelection?.()?.toString()
      if (!textSelected && store.hasColors && store.selectedColorIndex >= 0) {
        e.preventDefault()
        const color = store.colors[store.selectedColorIndex]
        const text = store.getFormatted(color, store.selectedColorIndex)
        await copyToClipboard(text)
        toast.success(t('copiedToClipboard'))
      }
    }

    // Ctrl/Cmd + V - Paste image from clipboard
    if (modKey && e.key === 'v' && !e.shiftKey) {
      e.preventDefault()
      await pasteImageFromClipboard()
    }

    // Ctrl/Cmd + Z - Undo; Ctrl/Cmd + Shift + Z or Ctrl/Cmd + Y - Redo
    const key = e.key.toLowerCase()
    if (modKey && key === 'z' && store.currentImage) {
      e.preventDefault()
      if (e.shiftKey) store.redo()
      else store.undo()
    }
    if (modKey && key === 'y' && !e.shiftKey && store.currentImage) {
      e.preventDefault()
      store.redo()
    }

    // Arrow Up - Select previous color
    if (e.key === 'ArrowUp' && store.hasColors) {
      e.preventDefault()
      const newIndex =
        store.selectedColorIndex > 0 ? store.selectedColorIndex - 1 : store.colors.length - 1
      store.setSelectedColor(newIndex)
    }

    // Arrow Down - Select next color
    if (e.key === 'ArrowDown' && store.hasColors) {
      e.preventDefault()
      const newIndex =
        store.selectedColorIndex < store.colors.length - 1 ? store.selectedColorIndex + 1 : 0
      store.setSelectedColor(newIndex)
    }

    // Enter - Copy selected color (alternative)
    if (e.key === 'Enter' && store.hasColors && store.selectedColorIndex >= 0) {
      e.preventDefault()
      const color = store.colors[store.selectedColorIndex]
      const text = store.getFormatted(color, store.selectedColorIndex)
      await copyToClipboard(text)
      toast.success(t('copiedToClipboard'))
    }
  }

  async function copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
  }

  async function pasteImageFromClipboard() {
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        for (const type of item.types) {
          if (type.startsWith('image/')) {
            const blob = await item.getType(type)
            if (await openFile(blob)) toast.success(t('imagePasted'))
            return
          }
        }
      }
      toast.info(t('noImageInClipboard'))
    } catch {
      // Clipboard API not supported or permission denied
      toast.error(t('clipboardError'))
    }
  }

  function init() {
    document.addEventListener('keydown', handleKeydown)
  }

  function destroy() {
    document.removeEventListener('keydown', handleKeydown)
  }

  onMounted(init)
  onUnmounted(destroy)

  return {
    init,
    destroy,
  }
}
