# E2E Tests — SOCAR Tech Session Hub

Python + Playwright + pytest E2E suite for `../session-hub`. See `../ralph/session-hub/playwright_tests/PRD.md` and `stories.json`.

## Stack
- `pytest` + `pytest-playwright` (provides the `page` fixture and `--base-url`, configured in `pytest.ini` — points at `http://localhost:5183`, not `innovation-hub`'s 5173)
- Plain, manually-editable test files — no custom test DSL/wrapper on top of Playwright
- Own `.venv` (Python 3.14) — `pip install -r requirements.txt` then `python -m playwright install chromium` before first run

## Conventions to preserve
- One test file per feature area (`test_auth.py`, `test_feed.py`, `test_moderation.py`, `test_detail.py`, `test_participation.py`, `test_profile.py`, `test_achievements.py`), matching `stories.json`.
- **The app requires sign-in** (mock gate, 4 accounts, only `u1` is moderator). Every test must sign in first via the shared `sign_in` fixture from `conftest.py`: `sign_in(page)` (defaults to `sign-in-as-u1`, Vugar Eyvazov) or `sign_in(page, "sign-in-as-u2")` for a specific account. Don't call `page.goto("/")` directly as a substitute — use the fixture so the gate is actually exercised.
- `/` redirects client-side to the current session's detail page — tests asserting on the home route should expect a URL like `/session/session-3`, not `/`.
- Ant Design `Popconfirm` (used for Stop/Delete/Withdraw) renders its confirm button in a floating `.ant-popconfirm` overlay that shares its label text with the trigger button — always scope with `page.locator(".ant-popconfirm").get_by_role("button", name=...)`, never a bare `get_by_role`.
- Several UI strings intentionally repeat (a presenter's own title appears both in the presenter list and in their "You're presenting ..." confirmation text) — prefer the stable `data-testid` suffixes (`participation-<id>-title`, `-presenter`, `-description`) or a scoped `.ant-list-item` locator over a bare `get_by_text`, which will hit Playwright's strict-mode violation.
- Each test should be independent (pytest-playwright gives a fresh `page`/context per test) — the app's state is in-memory and resets on `page.goto()`, so don't rely on ordering between test functions. A test that deletes seed data (e.g. `test_moderator_can_stop_then_delete_an_upcoming_session` removing `session-3`) only affects its own isolated context.
- Seed data (`session-1`/`session-2`/`session-3`, `participation-1..3`) is defined in `../session-hub/src/mock/data.ts` — keep test assertions in sync with that file if it changes. Mock accounts (`u1`-`u4`) are in `../session-hub/src/auth/mockUsers.ts`.

## Workflow
- Requires the frontend dev server running (`npm run dev` in `../session-hub`, default `http://localhost:5183`) — this suite cannot run standalone.
- Run with `./.venv/Scripts/python.exe -m pytest -q` (Windows) from this directory.

## Status
22/22 tests passing as of the last full run. `PW-001`..`PW-007` in `../ralph/session-hub/playwright_tests/stories.json` map one-to-one to the test files above — check that file for current progress before assuming coverage is missing.
