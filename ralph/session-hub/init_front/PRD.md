# PRD — SOCAR Tech Session Hub (Show & Tell Registration)

## 1. Summary
Internal corporate web app that digitizes the company's weekly "Show & Tell" session. Today, sessions are registered manually and the record is sent to HR, then to staff. This app replaces that manual chain: a moderator decides whether there's a session this Monday, and employees subscribe to present in it directly.

## 2. Status
**Built and verified.** Frontend implemented in `session-hub/` (React 19 + Vite + TS + Ant Design), E2E-covered by `session-hub-playwright-tests/` (22/22 passing as of this note). See `ralph/session-hub/session_participation/PRD.md` for the participation/moderation feature layered on top of this foundation.

## 3. Non-Goals
- No categories/tags on sessions — dropped during implementation as unnecessary complexity for a single weekly recurring session.
- No real HR approval workflow or role-based permissions beyond a single moderator flag — see section 5.
- No real email/HR-system integration — "notified HR" / "notified staff" is simulated in-app (confirmation banner), not a real email send.
- No public/external access — internal use only.

## 4. Tech Stack
- React 19 + Vite + TypeScript
- React Router
- Ant Design (antd) — enterprise-style components
- Mock data layer (in-memory), no backend/persistence beyond the browser session

## 5. Users & Roles
- Four mock identities (same people as `innovation-hub`'s mock accounts): Vugar Eyvazov, Firuz Musayev, Nariman Nehmedov, Farman Farmanov.
- **Only Vugar Eyvazov is a moderator** (`role: 'moderator'`) — everyone else is `role: 'employee'`.
- Sign-in is a mock gate (pick an account from a list) — not real authentication. Session persists via `localStorage`, keyed by user id (not the full user object) so the auth shape can evolve without breaking stored sessions.

## 6. Cadence
- Sessions are **weekly**, always on **Monday at 10:00** in the **Chill Room** — these are fixed defaults, editable by the moderator per-session if needed (e.g. to move a specific week's session).
- The moderator's real decision each week is just **whether a session happens at all** — there is no auto-created recurring session; if the moderator doesn't register one, there isn't one that week.
- Title/description of the session itself are fixed ("Weekly Show & Tell" / generic description) — the moderator does not need to write session-level copy.

## 7. Core Features
- [x] Mock sign-in gate, single moderator among 4 accounts
- [x] Home page (`/`) redirects straight to the current (soonest upcoming, non-cancelled) session's detail — employees see the description immediately, not a list
- [x] Session detail page: title, description, date/time/location, status (Upcoming/Completed/Cancelled), presenter list
- [x] Moderation page (`/moderation`, moderator-only): register a session (date/time/location editable, defaulted to next Monday/10:00/Chill Room), list upcoming sessions with Stop (cancel) and Delete actions, and a link to the last past session
- [x] Full participation feature — see `ralph/session-hub/session_participation/PRD.md`

## 8. Data Model
```ts
type SessionStatus = 'scheduled' | 'cancelled'

type Session = {
  id: string
  title: string
  description: string
  date: string        // "YYYY-MM-DD"
  time: string         // "HH:mm"
  location: string
  status: SessionStatus
  createdBy: string     // moderator's user id
  createdAt: string
}
```

## 9. Pages / Routes
- `/` — redirects to the current session's detail (or an empty state if none scheduled)
- `/moderation` — moderator-only: register/stop/delete sessions, see the last session
- `/session/:id` — session detail + presenter list + present/withdraw/edit
- `/profile` — signed-in user's own profile + achievements

## 10. Acceptance Criteria
- All stories in `stories.json` implemented and marked `"done"`.
- App builds (`npm run build`) and runs (`npm run dev`) without errors.
- Full Playwright suite (`session-hub-playwright-tests/`) passes.
