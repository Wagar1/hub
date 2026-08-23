import type { Session } from '../types/session'

// Status is derived from date, never stored (see PRD data model).
export function isUpcoming(session: Session, now: Date = new Date()): boolean {
  const sessionDateTime = new Date(`${session.date}T${session.time}:00`)
  return sessionDateTime.getTime() >= now.getTime()
}
