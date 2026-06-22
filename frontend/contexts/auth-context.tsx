'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from 'react'
import * as api from '@/lib/api'
import type { User, TokenPair } from '@/lib/types'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type AuthContextValue = {
  user: User | null
  accessToken: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const AuthContext = createContext<AuthContextValue | null>(null)

/**
 * Décode le champ `exp` d'un JWT sans vérifier la signature.
 * JWT payload est en base64url — on remplace - et _ avant atob().
 * Retourne l'expiration en millisecondes, ou null si le token est malformé.
 */
function decodeExpiry(token: string): number | null {
  try {
    const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(b64))
    return typeof payload.exp === 'number' ? payload.exp * 1000 : null
  } catch {
    return null
  }
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Refs pour les données mutables — évite les stale closures dans le timer
  const refreshTokenRef = useRef<string | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  const clearSession = useCallback(() => {
    clearTimer()
    setUser(null)
    setAccessToken(null)
    refreshTokenRef.current = null
  }, [])

  /**
   * Assigné directement dans le corps du composant (pas dans useCallback)
   * pour que le timer lise toujours la version fraîche de la fonction,
   * sans dépendances circulaires entre hooks.
   */
  const scheduleRefreshRef = useRef<(tokens: TokenPair) => void>(() => {})

  scheduleRefreshRef.current = (tokens: TokenPair) => {
    clearTimer()

    const expiresAt = decodeExpiry(tokens.access_token)
    if (!expiresAt) return

    // Refresh 1 minute avant l'expiration
    const delay = expiresAt - Date.now() - 60_000
    if (delay <= 0) return

    timerRef.current = setTimeout(async () => {
      if (!refreshTokenRef.current) {
        clearSession()
        return
      }
      try {
        const newTokens = await api.refreshToken(refreshTokenRef.current)
        setAccessToken(newTokens.access_token)
        refreshTokenRef.current = newTokens.refresh_token
        scheduleRefreshRef.current(newTokens)
      } catch {
        // Refresh token expiré ou révoqué — on déconnecte
        clearSession()
      }
    }, delay)
  }

  const login = useCallback(
    async (email: string, password: string) => {
      const tokens = await api.login(email, password)
      const me = await api.getMe(tokens.access_token)
      refreshTokenRef.current = tokens.refresh_token
      setUser(me)
      setAccessToken(tokens.access_token)
      scheduleRefreshRef.current(tokens)
    },
    [],
  )

  const logout = useCallback(() => {
    clearSession()
  }, [clearSession])

  // Les tokens sont en mémoire uniquement — rien à restaurer au montage.
  // On passe isLoading à false après le premier rendu pour que le layout
  // puisse afficher le bon écran (login vs app) sans flash.
  useEffect(() => {
    setIsLoading(false)
    return clearTimer
  }, [])

  return (
    <AuthContext.Provider value={{ user, accessToken, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé dans <AuthProvider>')
  return ctx
}
