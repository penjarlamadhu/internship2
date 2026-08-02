import React, { createContext, useState, useEffect } from 'react'
import authService from '../services/authService'
import { getToken, setToken, removeToken } from '../utils/storage'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(getToken())
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (token) {
      // in a real app you'd fetch user details
      setUser({ name: 'Demo User' })
    } else {
      setUser(null)
    }
  }, [token])

  async function login({ email, password }) {
    const res = await authService.login({ email, password })
    if (res?.token) {
      setToken(res.token)
      setTokenState(res.token)
      setUser(res.user)
      return true
    }
    return false
  }

  function logout() {
    removeToken()
    setTokenState(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
