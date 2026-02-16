import React, { createContext, useEffect, useState } from 'react'
import api from '../utils/api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pt_user')) } catch { return null }
  })
  const [token, setToken] = useState(() => localStorage.getItem('pt_token'))

  useEffect(() => {
    if (token) localStorage.setItem('pt_token', token); else localStorage.removeItem('pt_token')
    if (user) localStorage.setItem('pt_user', JSON.stringify(user)); else localStorage.removeItem('pt_user')
  }, [token, user])

  const login = (data) => { setToken(data.token); setUser(data.user) }
  const logout = () => { setToken(null); setUser(null) }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, api }}>
      {children}
    </AuthContext.Provider>
  )
}
