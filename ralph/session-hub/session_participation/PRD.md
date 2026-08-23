# PRD — Session Participation

## 1. Summary
Employees see the current Show & Tell session and subscribe themselves as a presenter — a title, a short description of what they'll show, and a fixed 10-minute slot. Anyone (including the moderator) can present; only the moderator can create the session itself. Presenters can edit or withdraw their own entry at any time before the session.

## 2. Status
**Built and verified.** Implemented in `session-hub/src/pages/SessionDetailPage.tsx` + `session-hub/src/state/store.tsx`. E2E-covered by `session-hub-playwright-tests/tests/test_participation.py`.

## 3. Core Features
- [x] Any signed-in employee can present at an upcoming, non-cancelled session by submitting a title + description (fixed 10-minute duration, not user-editable)
- [x] Presenting immediately adds them to the visible presenter list — no separate "attendee" concept; presenting *is* participating
- [x] A presenter can withdraw their own entry (with a confirm step), freeing them to present again later
- [x] A presenter can edit their own title/description in place, without withdrawing and re-presenting
- [x] The presenter list is visible to everyone who can see the session (staff and moderator alike) — title, presenter name, department (snapshotted at presenting time), duration, and description
- [x] A user can only have one active presentation per session (the form is replaced by their own entry once they've presented)

## 4. Non-Goals
- No cap on number of presenters per session.
- No moderator approval of individual presentations — presenting is self-service for any signed-in employee.
- No editing of duration (fixed at 10 minutes) or of another presenter's entry.

## 5. Data Model
```ts
type Participation = {
  id: string
  sessionId: string
  presenterId: string
  presenter: string        // display name, snapshot at presenting time
  department: string        // snapshot at presenting time
  title?: string
  description?: string
  durationMinutes: number    // always 10
  createdAt: string
}
```
`title`/`description` are optional at the type level only because a few seed/demo entries predate the field being required in the form — new presentations always require both.

## 6. Example
Seed data (`session-hub/src/mock/data.ts`) includes a real example of the shape this feature produces — Nariman Nehmedov subscribing to present at `session-3` ("Weekly Show & Tell"):
```ts
{
  id: 'participation-3',
  sessionId: 'session-3',
  presenterId: 'u3',
  presenter: 'Nariman Nehmedov',
  department: 'Digital Product Development',
  title: 'GitLab CI/CD',
  description: 'A walkthrough of our GitLab CI/CD pipeline setup and what changed for everyday development.',
  durationMinutes: 10,
  createdAt: '2026-08-21T09:00:00.000Z',
}
```
This is what appears in the presenter list on the session detail page, and what Nariman would see an Edit/Withdraw action on (since `presenterId` matches his own signed-in id).

## 7. Interaction Notes
- Presenting, withdrawing, and editing are all scoped to `p.presenterId === currentUser.id` — a user only ever sees Edit/Withdraw actions on their own entry.
- Withdraw and edit are both destructive/replacing enough to warrant a confirm step (Popconfirm) for withdraw; edit is inline (Save/Cancel) since it's non-destructive.

## 8. Acceptance Criteria
- All stories in `stories.json` implemented and marked `"done"`.
- Full Playwright suite passes (`session-hub-playwright-tests/`).
