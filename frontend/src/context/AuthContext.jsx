import { createContext, useContext, useEffect, useState } from 'react'
import apiClient from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('urbanpark_token')))

  useEffect(() => {
    const token = localStorage.getItem('urbanpark_token')
    if (!token) {
      return
    }

    apiClient
      .get('/api/auth/me')
      .then((res) => {
        const data = res.data
        const restored = {
          id: data.id,
          name: data.name,
          email: data.email,
          role: data.role,
        }
        setUser(restored)
      })
      .catch(() => {
        localStorage.removeItem('urbanpark_token')
        localStorage.removeItem('urbanpark_user')
        setUser(null)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const login = async (email, password) => {
    const res = await apiClient.post('/api/auth/login', { email, password })
    const data = res.data
    localStorage.setItem('urbanpark_token', data.token)
    const loggedInUser = {
      id: data.userId,
      name: data.name,
      email: data.email,
      role: data.role,
    }
    localStorage.setItem('urbanpark_user', JSON.stringify(loggedInUser))
    setUser(loggedInUser)
    return loggedInUser
  }

  const register = async (payload) => {
    const res = await apiClient.post('/api/auth/register', payload)
    const data = res.data
    localStorage.setItem('urbanpark_token', data.token)
    const registeredUser = {
      id: data.userId,
      name: data.name,
      email: data.email,
      role: data.role,
    }
    localStorage.setItem('urbanpark_user', JSON.stringify(registeredUser))
    setUser(registeredUser)
    return registeredUser
  }

  const logout = () => {
    localStorage.removeItem('urbanpark_token')
    localStorage.removeItem('urbanpark_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
