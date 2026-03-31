import { useState, useCallback, useEffect } from 'react'

type TranslationsResponse = {
  lang: string
  translations: Record<string, string>
  ar_translations: Record<string, string>
}

const useGetTranslations = (autoFetch = true) => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<TranslationsResponse | null>(null)
  const [error, setError] = useState<Error | null>(null)

  const fetchTranslations = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await frappe.call('mini_erp.api.get_translations')

      setData(response.message)
    } catch (err) {
      console.error('Error fetching translations:', err)
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [])

  // Auto-fetch if requested
  useEffect(() => {
    if (import.meta.env.DEV) return;
    if (autoFetch) fetchTranslations()
  }, [autoFetch, fetchTranslations])

  return { data, loading, error, fetchTranslations }
}

export default useGetTranslations
