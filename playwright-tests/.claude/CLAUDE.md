# E2E Tests — SOCAR Tech Innovation Hub

Python + Playwright + pytest E2E suite for `../frontend`. See root context in `../ralph/playwright_tests/PRD.md` and `stories.json`.

## Stack
- `pytest` + `pytest-playwright` (provides the `page` fixture and `--base-url`, configured in `pytest.ini`)
- Plain, manually-editable test files — no custom test DSL/wrapper on top of Playwright

## Conventions to preserve
- One test file per feature area (`test_feed.py`, `test_detail.py`, `test_comments.py`, `test_create_idea.py`, `test_auth.py`, `test_profile.py`, `test_categories.py`, `test_category_management.py`, `test_rich_editor.py`, `test_gamification.py`), matching the grouping in `stories.json`.
- `data-testid` on an antd `<Modal>` component lands on the always-present portal root wrapper, not the visible dialog — don't assert `to_be_visible()` on it; interact with fields inside the modal directly instead (Playwright's actionability waits handle the open animation).
- antd `Radio.Button`'s native `<input>` is visually off-screen; click the label text within the group instead of the testid'd input directly (or the click silently fails/times out).
- Tests target the frontend's `data-testid` attributes (see `../frontend/.claude/CLAUDE.md`) — don't fall back to CSS classes or text-only selectors where a testid exists, since those are the stable, intentional hooks.
- **The app requires sign-in** (mock Entra ID gate, see `../ralph/user_profile/PRD.md`) — every test must sign in first. Use the shared `sign_in` fixture from `conftest.py`: `sign_in(page)` (defaults to account `u1`) or `sign_in(page, "sign-in-as-u3")` for a specific one. Don't call `page.goto("/")` directly as a substitute; use the fixture so the gate is actually exercised the same way in every test.
- Watch for `get_by_text` matching both the header's `current-user` element and page content when a signed-in account's name also appears elsewhere (e.g. as a post/comment author) — scope the locator (e.g. `page.get_by_test_id("idea-detail").get_by_text(...)`) rather than asserting on `page.get_by_text(name)` bare.
- The app's state is in-memory only (no backend) and resets on a full page load, but the signed-in session persists across reloads via `localStorage` (that's `UP-006`). Use `page.goto(...)` for the *first* navigation in a test, but use client-side navigation (clicking a `Link`, e.g. `nav-home` / `nav-new-idea`) for any subsequent navigation within the same test where in-memory idea/comment state must be preserved — a second `page.goto()` will wipe whatever the test just created (though it will NOT sign you out).
- Each test should be independent (pytest-playwright gives a fresh `page`/context per test) — don't rely on ordering between test functions.
- Seed data (mock ideas `idea-1`/`idea-2`, comments `c1`/`c2`) is defined in `../frontend/src/mock/data.ts` — keep test assertions in sync with that file if it changes. Preset mock accounts (`u1`-`u4`) are in `../frontend/src/auth/mockUsers.ts`.

## Workflow
- Own git repo, Conventional Commits enforced via `.githooks/commit-msg` (same convention as `frontend/`), feature branch → merge to master per change.
- Requires the frontend dev server running (`npm run dev` in `../frontend`, default `http://localhost:5173`) — this suite cannot run standalone.

## Status
`PW-001`…`PW-021` from `../ralph/playwright_tests/stories.json` are formally tracked there; `test_categories.py`/`test_category_management.py` (category_hubs), `test_rich_editor.py` (rich_editor), and `test_gamification.py` (gamification) cover their respective `ralph/*/stories.json` files directly rather than duplicating PW-numbered entries. Check the relevant `stories.json` for current progress before assuming coverage is missing.
