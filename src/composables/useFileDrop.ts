import { ref } from 'vue'
import { useImageLoader } from './useImageLoader'

export function useFileDrop() {
  const { openFile } = useImageLoader()
  const isFileDragging = ref(false)

  function handleFileDragOver(e: DragEvent) {
    e.preventDefault()
    isFileDragging.value = true
  }

  function handleFileDragLeave(e: DragEvent) {
    e.preventDefault()
    isFileDragging.value = false
  }

  async function handleFileDrop(e: DragEvent) {
    e.preventDefault()
    isFileDragging.value = false

    const file = e.dataTransfer?.files?.[0]
    if (file) await openFile(file)
  }

  return { isFileDragging, handleFileDragOver, handleFileDragLeave, handleFileDrop }
}
