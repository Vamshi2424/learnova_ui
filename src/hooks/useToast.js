import { useCallback, useState } from 'react'

export function useToast() {
  const [toast, setToast] = useState(null)
  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type })
    window.setTimeout(() => setToast(null), 3600)
  }, [])
  return { toast, notify, clearToast: () => setToast(null) }
}

export function getApiError(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.error || error?.message || fallback
}
