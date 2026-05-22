import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from './ToastContext'
/* eslint-disable react-refresh/only-export-components */

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    sessionStorage.getItem('nexus-auth') === '1'
  )
  const navigate = useNavigate()
  const { add } = useToast()

  const login = useCallback(() => {
    setIsAuthenticated(true)
    sessionStorage.setItem('nexus-auth', '1')
    add('success', 'Welcome back — login successful!')
    navigate('/', { replace: true })
  }, [navigate, add])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('nexus-auth')
    add('info', 'You have been logged out safely.')
    navigate('/login', { replace: true })
  }, [navigate, add])

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
