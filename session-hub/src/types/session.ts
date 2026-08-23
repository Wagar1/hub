export type SessionStatus = 'scheduled' | 'cancelled'

// A Session is the Show & Tell event itself — created by a moderator.
// Employees subscribe as Participants to present a ~10 minute slot within it.
export type Session = {
  id: string
  title: string
  description: string
  date: string // ISO date, "YYYY-MM-DD"
  time: string // "HH:mm"
  location: string
  status: SessionStatus
  createdBy: string // moderator's user id
  createdAt: string
}

export type Participation = {
  id: string
  sessionId: string
  presenterId: string
  presenter: string
  department: string // snapshot of the presenter's department at subscribe time
  title?: string
  description?: string
  durationMinutes: number
  createdAt: string
}
