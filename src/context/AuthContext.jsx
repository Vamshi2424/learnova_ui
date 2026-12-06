import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lms_user')) || null } catch { return null }
  })
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('lms_token')))

  useEffect(() => {
    if (!localStorage.getItem('lms_token')) { setLoading(false); return }
    authApi.me()
      .then(({ data }) => { setUser(data.user); localStorage.setItem('lms_user', JSON.stringify(data.user)) })
      .catch(() => { localStorage.removeItem('lms_token'); localStorage.removeItem('lms_user'); setUser(null) })
      .finally(() => setLoading(false))
  }, [])

  const login = async (payload) => {
    const { data } = await authApi.login(payload)
    localStorage.setItem('lms_token', data.token)
    localStorage.setItem('lms_user', JSON.stringify(data.user))
    setUser(data.user)
    return data.user
  }

  const register = async (payload) => {
    const { data } = await authApi.register(payload)
    localStorage.setItem('lms_token', data.token)
    localStorage.setItem('lms_user', JSON.stringify(data.user))
    setUser(data.user)
    return data.user
  }

  const logout = async () => {
    try { if (localStorage.getItem('lms_token')) await authApi.logout() } catch { /* token can already be expired */ }
    localStorage.removeItem('lms_token')
    localStorage.removeItem('lms_user')
    setUser(null)
  }

  const value = useMemo(() => ({ user, loading, login, register, logout, isAuthenticated: Boolean(user) }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
