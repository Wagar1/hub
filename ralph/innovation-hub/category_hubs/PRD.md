# PRD — Category Hubs (Theme-Based Communities)

## 1. Summary
Introduce Reddit-style "communities" to the Innovation Hub, but theme-based rather than department-based: each idea belongs to exactly one **Category** (e.g. Automation, Cost Savings, Digitalization, Culture), and each category has its own hub page — a filtered feed, similar to a subreddit — so people can browse ideas by the kind of impact they represent instead of only by org structure.

## 2. Non-Goals (for now)
- No category-specific moderators or permissions yet — the "Açıq/Məhdud/Şəxsi" (Public/Restricted/Private) visibility choice at category-creation time (section 5.9) is **informational only**, not enforced access control. No real permission system exists yet.
- No category banners/custom theming per hub — same corporate Ant Design look everywhere, just a different filter/heading.
- Subscriptions (see 5.8) are **local to the browser only** for now — there's no per-user account state beyond the mock Entra identity from `ralph/user_profile`, so "who is subscribed" can't be synced across devices. This is a per-device preference, not a real per-user subscription.

**Scope change:** user-created categories were originally a non-goal (fixed, admin-managed list only) but were explicitly requested and built — see section 5.9. Anyone can create a category now; there's no moderation/dedup step, so near-duplicate categories are possible. Revisit if that becomes a real problem with actual usage.

## 3. Relationship to existing `tags`
Category and tags are two different things and both stay:
- **Category** — required, single-select, from a fixed list. This is the "hub" the idea lives in (like a subreddit). Every idea has exactly one.
- **Tags** — optional, freeform, multi-select (already implemented). Cross-cutting labels within a category, unchanged from current behavior.

## 4. Category List
Built-in seed categories (`frontend/src/state/categories.tsx`, `BUILTIN_CATEGORIES`):
- Automation
- Cost Savings
- Digitalization (default-subscribed for everyone — see 5.8)
- Culture

The list is no longer fixed — see 5.9. Anyone can add a category; built-ins plus user-created ones are merged into one list everywhere (sidebar, discovery page, hub routing, create-idea selector).

## 5. Core Features

### 5.1 Category on an Idea
- [ ] `category` becomes a required field on `Idea` (single value from the fixed list)
- [ ] Existing seed ideas get a category assigned — both current seed ideas (the Nintex-style workflow platform and the unified exam platform, `frontend/src/mock/data.ts`) belong to **Digitalization**

### 5.2 Category Badge Display
- [ ] Category shown prominently on idea cards and detail page (visually distinct from tags — more like a subreddit name than a label, e.g. "in Automation")
- [ ] Clicking the category badge navigates to that category's hub page

### 5.3 Category Hub Page
- [ ] New route `/c/:category` shows the feed filtered to that category only
- [ ] Hub page shows the category name as a heading
- [ ] Existing sort (New/Top/Most Discussed) and tag filter still work within a hub page

### 5.4 Category Discovery Page
- [ ] Dedicated `/categories` page listing every category (name, idea count)
- [ ] Search/filter box on that page to narrow the list by category name as the list grows beyond the initial four
- [ ] Each row has an inline Join/Leave (subscribe/unsubscribe) control — no need to open the hub page just to subscribe (see 5.8)
- [ ] Each row links through to that category's hub page (`/c/:category`)
- [ ] `/all` shows ideas from every category combined, regardless of subscriptions (see 5.8 for the `/` vs `/all` split)

### 5.5 Left Sidebar Navigation
- [ ] Add a persistent left sidebar (antd `Layout.Sider`) to the app shell, listing all categories with inline join/leave and highlighting the currently active hub — the shell currently only has a `Header` + `Content`, so this fills space that's otherwise unused now that there's a real navigation concept to put there
- [ ] Sidebar is the fast path to switch hubs day-to-day; the dedicated `/categories` page (5.4) remains for search/discovery of the full list

### 5.6 New Idea Form
- [ ] Category selector added to the create-idea form, required field
- [ ] Form validates that a category is selected before submit

### 5.7 Right Sidebar — Tag Browser
- [ ] Add a persistent right sidebar listing all tags currently in use across ideas, with a search/filter box to find a specific tag as the tag list grows
- [ ] Clicking a tag in the sidebar applies the existing tag filter to the current feed (same mechanism as clicking a tag chip on a card — see `ralph/init_front/PRD.md` section 6.3)
- [ ] Complements the left category sidebar (5.5): categories on the left (which hub), tags on the right (cross-cutting filter within the hub)

### 5.8 Category Subscriptions
- [ ] Subscribe/unsubscribe toggle on each category hub page (e.g. a button on `/c/:category`)
- [ ] Subscribed categories are visually marked wherever categories are listed (e.g. in category discovery from 5.4, and highlighted in the left sidebar from 5.5)
- [ ] Subscription state persists across page reloads via `localStorage` (per-browser, see non-goal above — not synced across devices, no backend)
- [ ] Reddit-style Home/All split on the main feed: `/` ("Home") shows ideas only from subscribed categories, combined into one feed, same as Reddit's home feed; an explicit "All" toggle switches to every category combined
- [ ] If the user has zero subscriptions, `/` falls back to showing all categories (equivalent to "All") rather than an empty page, so a first-time visitor isn't staring at nothing

### 5.9 Create Category
- [ ] "Yeni kateqoriya" action (sidebar and manage-categories page) opens a modal: name, description (both required), and a visibility choice — Açıq/Məhdud/Şəxsi (Public/Restricted/Private), matching Reddit's community-type step but **informational only** (see Non-Goals — no real permission enforcement)
- [ ] Name is slugified into an id (Azerbaijani-alphabet aware); duplicate ids are not re-created
- [ ] On create, the user is taken straight to the new category's hub page
- [ ] New category is persisted (`localStorage`, same per-browser caveat as subscriptions) and immediately usable everywhere (sidebar, discovery page, create-idea selector)

### 5.10 Header Search (decorative)
- [ ] Search input in the header; focusing it opens a dropdown panel showing "Trending" categories (by idea count) as clickable links to their hub pages
- [ ] No real free-text search/filtering is implemented — this is a placeholder that behaves like *something* is there (trending links work) without a real search backend

### 5.11 Popular / Home Top Nav
- [ ] Sidebar top section, above the category list: Home (`/`) and Populyar (`/all?sort=top`) shortcuts, mirroring Reddit's Home/Popular nav
- [ ] `/all` (and any `IdeaListPage`-based route) honors an initial `?sort=` query param so the Populyar link lands pre-sorted by votes

## 6. Data Model Changes

```ts
type Category = string   // dynamic id, not a fixed union — see section 4/5.9

type CategoryDef = {
  id: string
  label: string
  description: string
  visibility: 'public' | 'restricted' | 'private'   // informational only, not enforced
}

type Idea = {
  // ...existing fields
  category: Category   // required field
}
```

## 7. Pages / Routes
- `/` — "Home" feed: subscribed categories combined (falls back to all categories if no subscriptions) — updated behavior
- `/all` — "All" feed: every category combined, regardless of subscriptions (new, mirrors Reddit's r/all)
- `/c/:category` — category hub feed (new)
- `/categories` — category discovery/search page with join/leave (new)
- `/idea/:id` — idea detail (unchanged)
- `/new` — create idea, now with category selector (updated)

## 8. Acceptance Criteria
- Acceptance criteria is that all E2E tests pass — a corresponding Playwright test plan should be added to `ralph/playwright_tests` covering: category shown on cards/detail, clicking category navigates to its hub, hub page filters correctly, category required on create form, creating a new category, default subscription, search-panel trending links, Populyar link sort.

## 9. Resolved Question
Category selector on the New Idea form defaults to empty, forcing an explicit choice — implemented as recommended.
