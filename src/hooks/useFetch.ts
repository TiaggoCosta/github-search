import { useState, useEffect } from 'react'

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      if (!url) return

      try {
        setLoading(true)
        setError(null)

        const response = await fetch(url, {
          headers: {
            Accept: 'application/vnd.github.v3+json',
          },
        })

        if (!response.ok) {
          if (
            response.headers.get('content-type')?.includes('application/json')
          ) {
            const errorData = await response.json()
            throw new Error(errorData.message || 'Erro desconhecido')
          }

          // Tratamento especial para limite de requisições
          if (response.status === 403) {
            const resetTime = response.headers.get('x-ratelimit-reset')
            const resetDate = resetTime
              ? new Date(parseInt(resetTime) * 1000)
              : null
            throw new Error(
              `Limite de requisições excedido. ${
                resetDate
                  ? `Tente novamente após ${resetDate.toLocaleTimeString()}`
                  : 'Tente novamente mais tarde.'
              }`
            )
          }

          throw new Error(`Erro ${response.status}: ${response.statusText}`)
        }

        const json = (await response.json()) as T
        setData(json)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [url])

  return { data, loading, error }
}
