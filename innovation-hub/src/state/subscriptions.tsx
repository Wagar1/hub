import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Category } from '../types/category'

const STORAGE_KEY = 'innovation-hub.subscribed-categories'

type Subscriptions = {
  subscribed: Set<Category>
  isSubscribed: (category: Category) => boolean
  toggle: (category: Category) => void
}

const SubscriptionsContext = createContext<Subscriptions | null>(null)

const DEFAULT_SUBSCRIPTIONS: Category[] = ['digitalization']

function readStored(): Category[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const stored = raw ? (JSON.parse(raw) as Category[]) : []
    // Everyone in the system is joined to the defaults (e.g. Digitalization),
    // including browsers with pre-existing stored state from earlier testing.
    return Array.from(new Set([...DEFAULT_SUBSCRIPTIONS, ...stored]))
  } catch {
    return DEFAULT_SUBSCRIPTIONS
  }
}

export function SubscriptionsProvider({ children }: { children: ReactNode }) {
  const [subscribed, setSubscribed] = useState<Set<Category>>(() => new Set(readStored()))

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(subscribed)))
  }, [subscribed])

  const toggle = (category: Category) => {
    setSubscribed((prev) => {
      const next = new Set(prev)
      if (next.has(category)) {
        next.delete(category)
      } else {
        next.add(category)
      }
      return next
    })
  }

  return (
    <SubscriptionsContext.Provider
      value={{ subscribed, isSubscribed: (category) => subscribed.has(category), toggle }}
    >
      {children}
    </SubscriptionsContext.Provider>
  )
}

export function useSubscriptions() {
  const ctx = useContext(SubscriptionsContext)
  if (!ctx) throw new Error('useSubscriptions must be used within SubscriptionsProvider')
  return ctx
}
