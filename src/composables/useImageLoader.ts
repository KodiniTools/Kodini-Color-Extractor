import { usePaletteStore } from '../stores/palette'
import { useToast } from './useToast'
import { useI18n } from './useI18n'

/** Error toasts stay a little longer than the 2.5 s default: they ask for an action. */
const ERROR_TOAST_MS = 6000

/** Reads a file or blob as a data URL. */
export function readAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error ?? new Error('read failed'))
    reader.readAsDataURL(file)
  })
}

/**
 * The one way a new image enters the extractor (upload, drop, paste, sample,
 * gallery): neutral sliders, extraction, and a message when the browser
 * cannot read the image or the file is no image at all.
 */
export function useImageLoader() {
  const store = usePaletteStore()
  const toast = useToast()
  const { t } = useI18n()

  /** Opens an image URL or data URL. Resolves false (with a message) on failure. */
  async function openSrc(src: string): Promise<boolean> {
    const ok = await store.openImage(src)
    if (!ok) toast.error(t('imageUnreadable'), ERROR_TOAST_MS)
    return ok
  }

  /** Opens an image file or clipboard blob. */
  async function openFile(file: Blob): Promise<boolean> {
    if (!file.type.startsWith('image/')) {
      toast.error(t('notAnImage'), ERROR_TOAST_MS)
      return false
    }
    let src: string
    try {
      src = await readAsDataUrl(file)
    } catch {
      toast.error(t('imageUnreadable'), ERROR_TOAST_MS)
      return false
    }
    return openSrc(src)
  }

  return { openSrc, openFile }
}
