# PRD — Profile & Achievements

## 1. Summary
A profile page for the signed-in user showing their identity, the sessions they've presented, and gamification badges/achievements earned from their Show & Tell activity — same pattern as `innovation-hub`'s profile + gamification, merged into one feature here since it's a single-page combo.

## 2. Status
**Built and verified.** `session-hub/src/pages/ProfilePage.tsx` + `session-hub/src/gamification/`. Achievements render in a sticky right-hand sidebar card (Reddit-style layout), main content (identity, stats, session lists) on the left.

## 3. Non-Goals
- No editing of profile fields — identity comes from the mock sign-in, read-only here.
- No custom avatar upload — initials avatar only.
- No cross-user profile viewing yet (`/profile` is always the signed-in user's own) — every mock account can view their own via sign-in, so this isn't currently a blocker.
- No category-based badges — categories were dropped from the whole app; badges are based purely on session count and timing.

## 4. Core Features
- [x] Left column: identity (avatar, name, job title, department), stats (sessions presented, upcoming count), Upcoming/Past session lists (reusing `SessionCard`)
- [x] Right column: `AchievementsSection` in a sticky `Card`, badges computed via a pure function (`gamification/badges.ts`) from the user's `Participation[]` — not stored
- [x] Badge groups: Getting Started, Contribution, Recognition
- [x] Locked progressive badges show progress toward the next threshold (e.g. "2/3 sessions")

## 5. Badge Definitions
| id | group | label | unlock condition |
|---|---|---|---|
| first_session | getting_started | First Session | Presented >= 1 session |
| first_registration | getting_started | Registered | Same condition as first_session, kept distinct for UI grouping |
| regular_presenter | contribution | Regular Presenter | Presented >= 3 sessions |
| show_and_tell_veteran | contribution | Show & Tell Veteran | Presented >= 5 sessions |
| early_bird | recognition | Early Bird | Subscribed to present >= 14 days before the session date |

## 6. Data Model
```ts
type BadgeInput = {
  sessionCount: number
  hasEarlyRegistration: boolean
}
```
Derived by `gamification/deriveBadgeInput.ts` from the signed-in user's `Participation[]` joined against `Session[]` — no new persisted fields.

## 7. Pages / Routes
- `/profile` — the signed-in user's own profile

## 8. Acceptance Criteria
- All stories in `stories.json` implemented and marked `"done"`.
- Badge logic is a pure, unit-testable function.
- Full Playwright suite passes (`test_profile.py`, `test_achievements.py`).
