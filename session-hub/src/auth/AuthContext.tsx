import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { MockUser } from './types'
import { findMockUserById } from './mockUsers'

const STORAGE_KEY = 'session-hub.mock-auth-user-id'

type Auth = {
  currentUser: MockUser | null
  signIn: (user: MockUser) => void
  signOut: () => void
}

const AuthContext = createContext<Auth | null>(null)

function readStoredUser(): MockUser | null {
  try {
    const id = localStorage.getItem(STORAGE_KEY)
    return id ? (findMockUserById(id) ?? null) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<MockUser | null>(readStoredUser)

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, currentUser.id)
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [currentUser])

  return (
    <AuthContext.Provider value={{ currentUser, signIn: setCurrentUser, signOut: () => setCurrentUser(null) }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
