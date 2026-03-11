import { createContext, useContext } from 'react'

export interface User {
  id?: number
  nombre?: string
  correo: string
  tfaEnabled?: boolean
}

export interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  login: (accessToken: string, refreshToken: string, userData: User) => void
  logout: () => Promise<void>
  logoutAllDevices: () => Promise<void>
  setUserData: (userData: User) => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider')
  }

  return context
}