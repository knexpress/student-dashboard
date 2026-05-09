/* Context files export hooks alongside providers (react-refresh convention). */
/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'smes-auth'

export type AuthState = {
  token: string | null
  email: string | null
  remember: boolean
}

type AuthContextValue = AuthState & {
  login: (email: string, password: string, remember: boolean) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readStored(): AuthState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY)
    if (!raw) return { token: null, email: null, remember: false }
    const parsed = JSON.parse(raw) as AuthState
    return {
      token: parsed.token ?? null,
      email: parsed.email ?? null,
      remember: Boolean(parsed.remember),
    }
  } catch {
    return { token: null, email: null, remember: false }
  }
}

function persist(state: AuthState) {
  const payload = JSON.stringify(state)
  sessionStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(STORAGE_KEY)
  const target = state.remember ? localStorage : sessionStorage
  if (state.token) target.setItem(STORAGE_KEY, payload)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => readStored())

  const login = useCallback(
    async (email: string, _password: string, remember: boolean) => {
      await new Promise((r) => setTimeout(r, 900))
      const next: AuthState = {
        token: `sess_${crypto.randomUUID()}`,
        email,
        remember,
      }
      setState(next)
      persist(next)
    },
    [],
  )

  const logout = useCallback(() => {
    const next: AuthState = { token: null, email: null, remember: false }
    setState(next)
    persist(next)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      login,
      logout,
    }),
    [login, logout, state],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('AuthProvider missing')
  return ctx
}
