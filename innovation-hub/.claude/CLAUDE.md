# Frontend — SOCAR Tech Innovation Hub

React 19 + TypeScript + Vite app implementing `ralph/init_front/PRD.md` / `stories.json`. See root `.claude/CLAUDE.md` for overall project context.

## Stack
- React 19, React Router (`BrowserRouter` in `main.tsx`), Ant Design (`antd` + `@ant-design/icons`)
- State: React Context + `useState`, no external state library (see `src/state/store.tsx`) — deliberately simple since this is mock/in-memory data, no backend yet
- Testing: Vitest + React Testing Library for unit tests (`*.test.ts(x)` next to the code they test); Playwright E2E tests live in the separate `ralph/playwright_tests` project (not in this repo)

## Structure
- `src/types/idea.ts` — `Idea`, `Comment`, `IdeaStatus` types + status label/color maps. Single source of truth for the data shape — change types here, not ad-hoc in components.
- `src/mock/data.ts` — seed data (`mockIdeas`, `mockComments`)
- `src/state/store.tsx` — `StoreProvider` + `useStore()`. All mutations (vote, add idea, add comment/reply) go through this — don't mutate idea/comment arrays directly in components. `addIdea`/`addComment` take an optional `author` param (defaults to `'You'`) — real call sites pass `currentUser?.displayName` from `useAuth()`.
- `src/state/commentTree.ts` — pure function to build a parent→children map from a flat comment list. Used by `CommentThread`; kept separate so it's unit-testable without rendering.
- `src/auth/` — mock authentication (see `ralph/user_profile/PRD.md`, status: mock version built). `AuthContext.tsx` (`AuthProvider` + `useAuth()`, persists to `localStorage`), `mockUsers.ts` (4 preset test identities), `types.ts` (`MockUser`). **Not real Entra ID** — a stand-in for local testing until a real Entra App Registration exists.
- `src/pages/SignInPage.tsx` — gate shown when `currentUser` is null; clearly labeled "Test Mode" (not real Microsoft branding, to avoid impersonation)
- `src/components/AuthorLink.tsx` — resolves an `author` display-name string to a mock user via `findMockUserByDisplayName` and links to `/u/:id`; falls back to plain text if unresolvable. Used everywhere an author name is rendered (`IdeaCard`, `IdeaDetailPage`, `CommentThread`).
- `src/pages/ProfilePage.tsx` (`/u/:id`) — shows a mock user's identity + their ideas/comments/stats, filtered from the store by matching `author === user.displayName`. Shows a not-found state for unknown ids.
- `src/components/` — small single-purpose components: `VoteControl`, `StatusBadge`, `TagList`, `IdeaCard`, `CommentThread` (recursive `CommentNode` inside)
- `src/pages/` — `FeedPage`, `IdeaDetailPage`, `NewIdeaPage`, `SignInPage`, routed from `App.tsx` (`AppShell` renders `SignInPage` instead of the routed app when signed out)
- `src/pages/sortIdeas.ts` — pure sort function (`new` / `top` / `discussed`), extracted from `FeedPage` for unit testing
- `src/types/category.ts` — `Category = string` (dynamic id, not a fixed union). `src/state/categories.tsx` (`CategoriesProvider`/`useCategories()`) holds `BUILTIN_CATEGORIES` + user-created ones (`localStorage`-persisted); `addCategory(label, description, visibility, createdBy?)` slugifies the id. See `ralph/category_hubs/PRD.md`.
- `src/state/subscriptions.tsx` — per-browser category subscriptions (`localStorage`); Digitalization is force-included as a default for everyone (`readStored` unions it in), see CH-013.
- `src/pages/IdeaListPage.tsx` — shared feed-rendering component (sort + tag filter, reads `?tag=`/`?sort=` from the URL) reused by `FeedPage` (`/`, subscribed-only with all-categories fallback), `AllFeedPage` (`/all`), `CategoryHubPage` (`/c/:category`).
- `src/components/CategorySidebar.tsx` (left), `src/components/TagSider.tsx` (right) — persistent sidebars in `App.tsx`. `src/components/HeaderSearch.tsx` is decorative (no real search; the "trending" panel links to real category hubs).
- `src/components/MarkdownEditor.tsx` / `MarkdownContent.tsx` — toolbar-driven Markdown authoring (`NewIdeaPage` description field) and GFM rendering (`IdeaDetailPage`) via `react-markdown` + `remark-gfm`. Toolbar inserts syntax into a plain textarea; no WYSIWYG. See `ralph/rich_editor/PRD.md`.
- `src/gamification/badges.ts` — pure `computeBadges(input)`/`groupBadges()`; badges are derived from ideas/comments/subscriptions/created-categories, not stored. `src/components/AchievementsSection.tsx` renders them on `ProfilePage`; `UserMenu.tsx` shows the signed-in user's own unlocked count. See `ralph/gamification/PRD.md` — the "İlk Səs" (first vote) badge from the original PRD draft was dropped since votes aren't attributed to a user in the data model.

## Conventions to preserve
- Components stay single-purpose (SOLID-ish) — don't fold unrelated logic into an existing component; add a new small one instead.
- Interactive elements carry `data-testid` attributes (pattern: `idea-<id>-...`, `comment-<id>-...`) — these are the hooks the future Playwright suite (`ralph/playwright_tests`) will target. Keep them stable; don't rename without checking that PRD.
- Business logic (sorting, tree-building) lives in plain `.ts` functions, not inline in components, so it can be unit-tested directly.
- Tone/design: Ant Design defaults, plain and professional — no playful/entertainment styling.

## Testing notes
- jsdom's `window.localStorage` was undefined in this project's test environment (Node 22+'s experimental global `localStorage` interferes with jsdom's) — `src/setupTests.ts` installs an in-memory `Storage` polyfill so tests can rely on it. Don't remove it without re-verifying `AuthContext.test.tsx` still passes.

## Status
All of `ralph/init_front`, `ralph/user_profile`, `ralph/category_hubs`, `ralph/rich_editor`, `ralph/gamification` stories are done as of this note. Check each `stories.json` for current progress before assuming a feature is missing; flip a story to `"status": "done"` only after it's implemented and verified.
