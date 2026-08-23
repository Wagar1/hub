# PRD — SOCAR Tech Innovation Hub (Internal Idea Board)

## 1. Summary
An internal, Reddit-style web app where employees post ideas and discuss them via threaded comments and voting. Goal: surface and help analyze innovative ideas within the company (not a public product).

## 2. Non-Goals (for now)
- No public/external access — internal use only.
- No microservices / Kubernetes — single app, kept simple for now. Built as a standalone monolith so it *can* later be split out / integrated as one service within a larger multi-app environment, but not architected for that upfront.

## 3. Tech Stack (this phase)
- React 19 (latest stable) with Vite
- TypeScript
- React Router for navigation
- Ant Design (antd) — free, open-source (MIT), enterprise-style component library (tables, forms, tags, badges, filters)
- Mock data layer (local JSON / in-memory) standing in for the future API

## 4. Design
- Use Ant Design's default theme/components as the base — clean, neutral, enterprise look, minimal custom styling needed.
- Layout: top nav bar (logo/app name, "New Idea" button) + main content area; feed as a card/list layout (antd `List` or `Card`).
- Status badges use antd `Tag`/`Badge` with distinct colors per status (Proposed / Under Review / In Progress / Rejected / Implemented).
- Keep visual style plain and functional — this is an internal tool, not a branded product; avoid heavy custom theming for now.
- Tone is strict/professional corporate, not playful or entertainment-like Reddit (no memes, casual copy, emoji-heavy UI, playful colors) — this is a serious internal idea-evaluation tool.

## 5. Users
- Single role for now: **Employee**. No admin/moderation UI yet (add later once real usage patterns are known).

## 6. Core Features (Phase 1 — Frontend only)

### 6.1 Idea Feed
- [ ] List of idea posts (title, author, timestamp, tags, vote count, comment count)
- [ ] Sort by: New, Top, Most Discussed
- [ ] Filter by tag/category

### 6.2 Post Detail
- [ ] Full idea body (title, description, author, tags, status)
- [ ] Upvote / downvote control
- [ ] Threaded comments (nested replies)
- [ ] Comment upvote/downvote

### 6.3 Create Post
- [ ] Form: title, description, tags/category, (optional) status field (Proposed / Under Review / In Progress / Rejected / Implemented)

### 6.4 Comments
- [ ] Add top-level comment
- [ ] Reply to a comment (nested)
- [ ] Vote on a comment

### 6.5 Idea Status & Tags
- [ ] Tag/category chips shown on posts and used as filters
- [ ] Status badge shown on post (visual indicator, not yet editable by non-owners)

## 7. Data Model (frontend-side types, mock-backed)

```ts
type Idea = {
  id: string
  title: string
  description: string
  author: string
  createdAt: string
  tags: string[]
  status: 'proposed' | 'under_review' | 'in_progress' | 'rejected' | 'implemented'
  votes: number
  commentCount: number
}

type Comment = {
  id: string
  ideaId: string
  parentId: string | null
  author: string
  body: string
  createdAt: string
  votes: number
}
```

## 8. Pages / Routes
- `/` — Idea feed
- `/idea/:id` — Idea detail + comments
- `/new` — Create idea form

## 9. Acceptance Criteria (Phase 1)
- Acceptance criteria is that all E2E tests pass — see `ralph/playwright_tests/PRD.md` for the corresponding Playwright test plan covering every feature in section 6.
