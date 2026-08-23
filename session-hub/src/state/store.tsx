import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Participation, Session } from '../types/session'
import { mockParticipations, mockSessions } from '../mock/data'

type NewSessionInput = {
  title: string
  description: string
  date: string
  time: string
  location: string
}

const PARTICIPATION_DURATION_MINUTES = 10

type NewParticipationInput = {
  title: string
  description: string
}

type Store = {
  sessions: Session[]
  participations: Participation[]
  addSession: (input: NewSessionInput, createdBy: string) => Session
  addParticipation: (
    sessionId: string,
    input: NewParticipationInput,
    presenterId: string,
    presenter: string,
    department: string,
  ) => Participation
  cancelSession: (sessionId: string) => void
  deleteSession: (sessionId: string) => void
  deleteParticipation: (participationId: string) => void
  updateParticipation: (participationId: string, input: NewParticipationInput) => void
}

const StoreContext = createContext<Store | null>(null)

let nextSessionId = mockSessions.length + 1
let nextParticipationId = mockParticipations.length + 1

export function StoreProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions] = useState<Session[]>(mockSessions)
  const [participations, setParticipations] = useState<Participation[]>(mockParticipations)

  const value = useMemo<Store>(
    () => ({
      sessions,
      participations,
      addSession: (input, createdBy) => {
        const session: Session = {
          id: `session-${nextSessionId++}`,
          title: input.title,
          description: input.description,
          date: input.date,
          time: input.time,
          location: input.location,
          status: 'scheduled',
          createdBy,
          createdAt: new Date().toISOString(),
        }
        setSessions((prev) => [session, ...prev])
        return session
      },
      addParticipation: (sessionId, input, presenterId, presenter, department) => {
        const participation: Participation = {
          id: `participation-${nextParticipationId++}`,
          sessionId,
          presenterId,
          presenter,
          department,
          title: input.title,
          description: input.description,
          durationMinutes: PARTICIPATION_DURATION_MINUTES,
          createdAt: new Date().toISOString(),
        }
        setParticipations((prev) => [...prev, participation])
        return participation
      },
      cancelSession: (sessionId) => {
        setSessions((prev) => prev.map((s) => (s.id === sessionId ? { ...s, status: 'cancelled' } : s)))
      },
      deleteSession: (sessionId) => {
        setSessions((prev) => prev.filter((s) => s.id !== sessionId))
        setParticipations((prev) => prev.filter((p) => p.sessionId !== sessionId))
      },
      deleteParticipation: (participationId) => {
        setParticipations((prev) => prev.filter((p) => p.id !== participationId))
      },
      updateParticipation: (participationId, input) => {
        setParticipations((prev) =>
          prev.map((p) =>
            p.id === participationId ? { ...p, title: input.title, description: input.description } : p,
          ),
        )
      },
    }),
    [sessions, participations],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
