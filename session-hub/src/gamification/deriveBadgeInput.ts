import type { Participation, Session } from '../types/session'
import type { BadgeInput } from './badges'

export function deriveBadgeInput(userId: string, sessions: Session[], participations: Participation[]): BadgeInput {
  const theirs = participations.filter((p) => p.presenterId === userId)

  return {
    sessionCount: theirs.length,
    hasEarlyRegistration: theirs.some((p) => {
      const session = sessions.find((s) => s.id === p.sessionId)
      if (!session) return false
      return (new Date(session.date).getTime() - new Date(p.createdAt).getTime()) / 86_400_000 >= 14
    }),
  }
}
