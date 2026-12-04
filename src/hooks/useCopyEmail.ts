import { useCallback, useState } from 'react'

export function useCopyEmail(email: string, resetDelayMs = 2200) {
  const [copied, setCopied] = useState(false)

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), resetDelayMs)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }, [email, resetDelayMs])

  return { copied, copyEmail }
}
