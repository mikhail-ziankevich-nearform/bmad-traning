import { useState, useEffect } from 'react'
import { getToken, createSession } from '@/api/client'

export function useSession() {
  const [token, setToken] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const initSession = async () => {
      let existingToken = getToken()

      if (!existingToken) {
        existingToken = await createSession()
      }

      setToken(existingToken)
      setIsReady(true)
    }

    initSession()
  }, [])

  return { token, isReady }
}
