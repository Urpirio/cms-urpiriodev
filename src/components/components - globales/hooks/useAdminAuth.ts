'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { apiPost } from '@/lib/api-client'
import {
  getUser,
  setToken,
  setUser,
  removeToken,
  removeUser,
} from '@/lib/auth'
import type { AuthUser } from '@/types'

interface LoginResponse {
  access_token: string
  user: AuthUser
}

interface UseAdminAuthReturn {
  user: AuthUser | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export function useAdminAuth(): UseAdminAuthReturn {
  const [user, setUserState] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  // Initialize user state from localStorage on mount
  useEffect(() => {
    setUserState(getUser())
  }, [])

  const login = useCallback(
    async (email: string, password: string): Promise<void> => {
      setLoading(true)
      try {
        const { access_token, user: authUser } = await apiPost<LoginResponse>(
          '/api/admin/auth/login',
          { email, password }
        )
      

        setToken(access_token)
        setUser(authUser)
        setUserState(authUser)

        // Set cookie for middleware
        document.cookie = `token=${access_token}; path=/`

        router.push('/admin')
      } finally {
        setLoading(false)
      }
    },
    [router]
  )

  const logout = useCallback(async (): Promise<void> => {
    removeToken()
    removeUser()
    setUserState(null)

    // Clear cookie
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'

    router.push('/admin')
  }, [router])

  return { user, loading, login, logout }
}
