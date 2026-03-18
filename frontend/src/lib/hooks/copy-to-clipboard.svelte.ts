// source: https://usehooks-ts.com/react-hook/use-copy-to-clipboard
let copiedText = $state<string | null>(null)

export function useCopyToClipboard() {
  async function copy(text: string): Promise<boolean> {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported")
      return false
    }

    try {
      await navigator.clipboard.writeText(text)
      copiedText = text
      setTimeout(() => {
        copiedText = null
      }, 2000)
      return true
    } catch (error) {
      console.warn("Copy failed", error)
      copiedText = null
      return false
    }
  }

  return {
    get copiedText() {
      return copiedText
    },
    copy,
  }
}
