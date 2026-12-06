import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { wait } from '../utils/wait'

const AuthContext = createContext(null)

const nameFromEmail = (email) => {
  const local = email.split('@')[0].replace(/[._-]+/g, ' ')
  return local.replace(/\b\w/g, (c) => c.toUpperCase())
}

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('gift-shop-user', null)

  const login = useCallback(
    async ({ email, password }) => {
      await wait(1100)
      if (password.length < 6) throw new Error('Incorrect email or password.')
      const next = { name: nameFromEmail(email), email, joined: new Date().toISOString() }
      setUser(next)
      return next
    },
    [setUser],
  )

  const signup = useCallback(
    async ({ name, email }) => {
      await wait(1300)
      const next = { name: name.trim(), email, joined: new Date().toISOString() }
      setUser(next)
      return next
    },
    [setUser],
  )

  const requestPasswordReset = useCallback(async () => {
    await wait(1200)
  }, [])

  const updateProfile = useCallback(
    async (patch) => {
      await wait(800)
      setUser((prev) => ({ ...prev, ...patch }))
    },
    [setUser],
  )

  const logout = useCallback(() => setUser(null), [setUser])

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, signup, logout, requestPasswordReset, updateProfile }),
    [user, login, signup, logout, requestPasswordReset, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
