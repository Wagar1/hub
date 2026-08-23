# PRD — E2E Browser Testing (Playwright, Python)

## 1. Summary
A separate Python project using Playwright for end-to-end browser testing of SOCAR Tech Session Hub. Purpose: verify the digitized Show & Tell flow — sign-in, moderation (register/stop/delete a session), presenting/withdrawing/editing, the home redirect to the current session, and profile/achievements — actually work in a real browser.

## 2. Status
**Built and passing.** Project lives in `session-hub-playwright-tests/` at the repo root (sibling to `session-hub/`, own venv — not mixed into the frontend project). 22/22 tests passing as of this note across 6 files.

## 3. Scope
Covers the core features defined in `ralph/session-hub/init_front/PRD.md` section 7, `ralph/session-hub/session_participation/PRD.md` section 3, and `ralph/session-hub/user_profile/PRD.md` section 4:
- `test_auth.py` — sign-in gate, 4-account picker, moderator-only nav visibility, sign-out, session persistence
- `test_feed.py` — home (`/`) redirects to the current upcoming session's detail
- `test_moderation.py` — moderator-only access, registering a session with defaults, stopping/deleting an upcoming session, the Last Session link
- `test_detail.py` — session detail rendering (Completed/Upcoming/not-found states, presenter count and list)
- `test_participation.py` — presenting, withdrawing, and editing a presentation slot
- `test_profile.py` — identity/stats/session lists on the profile page
- `test_achievements.py` — badge unlock/lock state, progress, grouping

## 4. Tech Stack
- Python 3.14
- `playwright` (Python) + `pytest` + `pytest-playwright`
- Own `.venv`, `requirements.txt` — separate from the frontend's npm project

## 5. Approach
- Tests run against the frontend dev server (`http://localhost:5183`, see `session-hub/package.json` — different port than `innovation-hub`'s 5173 so both can run side by side), configured via `pytest.ini`'s `--base-url`.
- Shared `sign_in(page, user_testid="sign-in-as-u1")` fixture in `conftest.py` — every test signs in first; there's no anonymous flow to test against beyond the gate itself.
- Ant Design `Popconfirm` interactions (Stop, Delete, Withdraw) are scoped via `.ant-popconfirm` to avoid strict-mode ambiguity with the trigger button sharing the same label text.
- List rows are targeted via `.ant-list-item` combined with distinguishing text, or the stable `data-testid` suffixes (`-title`, `-presenter`, `-description`) on presenter entries, rather than bare `get_by_text` — several UI strings repeat (e.g. a presenter's own title appears both in the list and in their "already presenting" confirmation), which makes untargeted text locators flaky.

## 6. Dependencies
- Requires `session-hub/` (React frontend) running via `npm run dev` first — these are E2E tests against a running app, not standalone.

## 7. Acceptance Criteria
- All stories in `stories.json` implemented and passing (`pytest`).
