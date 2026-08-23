# PRD — Achievements (Gamification)

## 1. Summary
Reddit-style Achievements to encourage participation on the Innovation Hub: badge groups shown on a person's profile page, each badge unlocked by a specific action (posting, commenting, voting, joining categories), with unlock progress shown for badges not yet earned. Purpose is to nudge quiet employees toward contributing, not entertainment for its own sake — framed as professional recognition, not a game.

## 2. Non-Goals (for now)
- No points/leaderboard/ranking between employees — badges are personal recognition, not a competition, to avoid an internal popularity contest.
- No badges tied to real-money or HR-visible rewards — purely an in-app engagement mechanic.
- No custom/uploadable badge art — a small fixed icon set is enough for v1.
- No moderation/admin UI for creating new badge types yet — the badge catalog is code-defined, same pattern as categories were before `ralph/category_hubs`.

## 3. Relationship to Other Features
- Depends on `ralph/user_profile` — achievements display **on the profile page** (`/u/:id`), alongside existing ideas/comments/stats.
- Achievement triggers read from the same data already tracked: `ralph/init_front` (ideas, comments, votes) and `ralph/category_hubs` (category subscriptions/creation).

## 4. Badge Groups & Badges (initial set)

### Başlanğıc (Getting Started)
- **İlk Addım** — sign in for the first time
- **İlk İdeya** — post your first idea
- **İlk Şərh** — write your first comment
- **İlk Səs** — cast your first vote
- **Kateqoriyaya Qoşulma** — subscribe to your first category

### Töhfə (Contribution) — progressive, unlock at each threshold
- **İdeya Müəllifi** — post 5 ideas
- **Fikir Mənbəyi** — post 15 ideas
- **İnnovator** — post 30 ideas

### Müzakirə (Discussion) — progressive
- **Söhbətcil** — write 10 comments
- **Müzakirə Ustası** — write 30 comments

### Tanınma (Recognition) — progressive, based on total votes received across a person's ideas
- **Bəyənilən** — 20 votes received
- **Etibarlı Səs** — 50 votes received
- **Liderlik** — 100 votes received

### İcma Qurucusu (Community Building)
- **Kateqoriya Yaradıcısı** — create a new category (see `ralph/category_hubs/PRD.md` section 5.5/5.6)
- **Aktiv Üzv** — subscribed to 3 or more categories

## 5. Core Features

### 5.1 Badge Data Model
- [ ] Fixed, code-defined badge catalog: `{ id, group, label, description, icon, threshold? }`
- [ ] Progressive badges (Contribution/Discussion/Recognition) store a numeric threshold; single-trigger badges (Getting Started/Community Building) don't need one

### 5.2 Badge Computation
- [ ] Badges are derived, not stored — computed from existing data (idea count, comment count, votes received, subscription count) each time a profile is viewed, same "no separate source of truth" approach as profile stats already use
- [ ] Unlocked badges show the date they were first satisfied (best-effort: derived from the relevant content's `createdAt`, e.g. first idea's post date for "İlk İdeya")

### 5.3 Profile Page — Achievements Section
- [ ] New "Nailiyyətlər" (Achievements) section on `/u/:id`, below existing ideas/comments
- [ ] Grouped by badge group (Başlanğıc, Töhfə, Müzakirə, Tanınma, İcma Qurucusu), each group shows "X / Y unlocked" like Reddit's "3 of 22 unlocked"
- [ ] Unlocked badges show in full color with the unlock date; locked badges show greyed out
- [ ] A locked progressive badge shows a progress indicator (e.g. "12/15 ideyalar") like Reddit's "1,492/10,000 bananas"

### 5.4 Self vs. Other Profiles
- [ ] Achievements are visible on everyone's profile (not just your own) — recognition is meant to be seen by colleagues, matching the "strict corporate, not entertainment" but still socially-visible tone

## 6. Design Notes
- Round badge icons (like Reddit), but simple flat icons/initials in the existing Ant Design palette rather than illustrated art — keep it corporate, not playful
- Locked badges: greyscale/reduced-opacity version of the same icon, not a mystery silhouette
- No animation/confetti on unlock for v1 — keep it understated

## 7. Acceptance Criteria
- Acceptance criteria is that all E2E tests pass — Playwright coverage to be added to `ralph/playwright_tests` covering: badges unlock correctly at their trigger/threshold, locked badges show correct progress, achievements section renders on any profile (not just your own).

## 8. Open Question for Review
Should "Töhfə"/"Müzakirə"/"Tanınma" thresholds (5/15/30 ideas, etc.) be tuned once there's real usage data, or are the initial numbers above fine to ship with for now? Recommend shipping as-is and revisiting after a few weeks of real activity.
