let copied = $state('')
let status = $state('')
let timer: ReturnType<typeof setTimeout>

/** One clipboard for the page: the last copied text and a message for a role="status" element. */
export const clipboard = {
  get copied() {
    return copied
  },
  get status() {
    return status
  },
  /** Copies text. When the browser refuses, selects `source` so the reader can copy it. */
  async copy(text: string, { what = 'Code', source }: { what?: string; source?: Element } = {}) {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(text)
      copied = text
      status = `${what} copied`
    } catch {
      if (source) window.getSelection()?.selectAllChildren(source)
      copied = ''
      status = source
        ? `${what} selected. Use your keyboard to copy it.`
        : `Couldn’t copy. The value is ${text}`
    }
    timer = setTimeout(() => {
      copied = ''
      status = ''
    }, 3000)
  },
}
