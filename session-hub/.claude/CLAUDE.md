# Frontend — SOCAR Tech Session Hub

React 19 + TypeScript + Vite app implementing `ralph/session-hub/init_front/PRD.md` + `ralph/session-hub/session_participation/PRD.md` + `ralph/session-hub/user_profile/PRD.md` / their `stories.json`. Same stack and conventions as the sibling `innovation-hub` project (see its own `.claude/CLAUDE.md`), corporate/serious tone, no playful styling.

## Stack
- React 19, React Router (`BrowserRouter` in `main.tsx`), Ant Design (`antd` + `@ant-design/icons`)
- State: React Context + `useState` (`src/state/store.tsx`) — in-memory only, no backend
- Testing: Playwright E2E in the separate `session-hub-playwright-tests` project (own venv, not in this repo) — no unit test setup in this project yet

## Structure
- `src/types/session.ts` — `Session` (the event, moderator-created) and `Participation` (a presenter's slot within it) types, plus `SessionStatus`. **No category concept** — dropped during implementation as unneeded complexity for one weekly recurring session.
- `src/mock/data.ts` — seed `mockSessions` / `mockParticipations`. Vugar Eyvazov (u1) presented `session-1`/`session-2` historically; Nariman Nehmedov (u3) presents `session-3` (the current/upcoming one) — GitLab CI/CD.
- `src/state/store.tsx` — `StoreProvider` + `useStore()`: `sessions`, `participations`, and `addSession` / `cancelSession` / `deleteSession` / `addParticipation` / `updateParticipation` / `deleteParticipation`. `deleteSession` cascades to delete its participations.
- `src/state/sessionStatus.ts` — `isUpcoming(session, now?)`, pure, derives upcoming/completed from `date`+`time` rather than a stored flag.
- `src/state/nextMonday.ts` — `getNextMonday()` plus the fixed defaults `SESSION_TIME` ('10:00'), `SESSION_LOCATION` ('Chill Room'), `SESSION_TITLE`/`SESSION_DESCRIPTION` ('Weekly Show & Tell' / generic blurb) used when a moderator registers a session. Sessions are weekly; the moderator's real decision is only whether one happens, not what it's called.
- `src/auth/` — mock auth: `mockUsers.ts` (4 preset identities, only `u1` Vugar Eyvazov has `role: 'moderator'`), `AuthContext.tsx` (persists **only the user id** to `localStorage`, re-resolved via `findMockUserById` on load — deliberately, so the `MockUser` shape can gain fields without breaking a previously-signed-in session), `types.ts`, `initials.ts`.
- `src/pages/SignInPage.tsx` — account-picker gate (like `innovation-hub`), Vugar tagged "Moderator".
- `src/pages/FeedPage.tsx` (`/`) — no feed/list; finds the soonest upcoming `status: 'scheduled'` session and `<Navigate>`s straight to its detail page. Empty state if none scheduled.
- `src/pages/SessionDetailPage.tsx` (`/session/:id`) — session info, presenter list (title/presenter/department/duration/description, **always shown in full**, not just a count), a "Present at This Session" form (title + description required, duration fixed at 10 min), and per-entry Edit (inline form) / Withdraw (Popconfirm) actions scoped to `p.presenterId === currentUser.id`.
- `src/pages/ModerationPage.tsx` (`/moderation`, moderator-only — non-moderators see a forbidden `Alert`) — register form (date/time/location default to next Monday/10:00/Chill Room via `nextMonday.ts`, editable; no title/description fields, those are fixed constants), upcoming-sessions list with Stop/Delete actions, and a "Last Session" card showing just the most recent past session's date, linking into its detail page.
- `src/pages/ProfilePage.tsx` (`/profile`) — two-column `Row`/`Col`: left (`md=16`) identity/stats/Upcoming+Past session lists; right (`md=8`) `AchievementsSection` inside a `position: sticky` `Card` — a Reddit-sidebar-style layout, by explicit request.
- `src/components/SessionCard.tsx`, `UserMenu.tsx`, `AchievementsSection.tsx` — small single-purpose components, same pattern as `innovation-hub`.
- `src/gamification/badges.ts` — pure `computeBadges(input)`/`groupBadges()`. Groups: `getting_started`, `contribution`, `recognition` (no `consistency` group — that only existed for the now-removed category-diversity badge).
- `src/gamification/deriveBadgeInput.ts` — joins a user's `Participation[]` against `Session[]` to build `BadgeInput` (`sessionCount`, `hasEarlyRegistration`).

## Conventions to preserve
- Components stay single-purpose; business logic in plain `.ts` functions (`sessionStatus.ts`, `nextMonday.ts`, `deriveBadgeInput.ts`) so it's testable without rendering.
- Interactive elements carry `data-testid` — presenter list entries expose `participation-<id>`, `participation-<id>-title`, `participation-<id>-presenter`, `participation-<id>-description` specifically so Playwright can target one field without ambiguous text matches (several UI strings intentionally repeat, e.g. a presenter's title appears in both the list and their own confirmation message).
- Ant Design `Popconfirm` (Stop/Delete/Withdraw) renders its confirm button in a `.ant-popconfirm` overlay sharing the trigger's label text — tests must scope to `.ant-popconfirm` rather than a bare `get_by_role("button", name=...)`.
- Don't reintroduce a categories/tags concept without checking `ralph/session-hub/init_front/PRD.md` section 3 (Non-Goals) — it was explicitly removed after being built once.
- Tone/design: Ant Design defaults, `colorPrimary: '#003366'` (corporate navy) via `ConfigProvider` in `App.tsx`.

## Status
All of `ralph/session-hub/init_front`, `session_participation`, `user_profile`, `playwright_tests` stories are done as of this note (22/22 Playwright tests passing). Check each `stories.json` for current progress before assuming a feature is missing.
