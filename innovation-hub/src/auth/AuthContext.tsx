import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { MockUser } from './types'

const STORAGE_KEY = 'innovation-hub.mock-auth-user'

type Auth = {
  currentUser: MockUser | null
  signIn: (user: MockUser) => void
  signOut: () => void
}

const AuthContext = createContext<Auth | null>(null)

function readStoredUser(): MockUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as MockUser) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<MockUser | null>(readStoredUser)

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [currentUser])

  return (
    <AuthContext.Provider
      value={{ currentUser, signIn: setCurrentUser, signOut: () => setCurrentUser(null) }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
