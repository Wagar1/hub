// Every Show & Tell session happens at a fixed time/place — the next Monday at 10:00, Chill Room.
// The moderator only decides whether one happens; title/description are fixed too.
export const SESSION_TIME = '10:00'
export const SESSION_LOCATION = 'Chill Room'
export const SESSION_TITLE = 'Weekly Show & Tell'
export const SESSION_DESCRIPTION = "This week's Show & Tell — anyone can subscribe to present a 10 minute slot."

export function getNextMonday(from: Date = new Date()): string {
  const date = new Date(from)
  date.setHours(0, 0, 0, 0)
  do {
    date.setDate(date.getDate() + 1)
  } while (date.getDay() !== 1)
  return date.toISOString().slice(0, 10)
}
