# PRD — E2E Browser Testing (Playwright, Python)

## 1. Summary
A separate Python project using Playwright for end-to-end browser testing of the SOCAR Tech Innovation Hub frontend. Purpose: verify all core features actually work correctly in a real browser (not just unit-level correctness).

## 2. Status
Built. All 12 stories (`PW-001`…`PW-012`) implemented and passing — see `stories.json`. Project lives in `playwright-tests/` at the repo root (own git repo).

## 3. Scope
Covers the core features defined in `ralph/init_front/PRD.md` section 6 (Core Features):
- Idea Feed: list rendering, sort (New / Top / Most Discussed), filter by tag/category
- Post Detail: full idea view, upvote/downvote, threaded/nested comments render correctly
- Create Post: form submission creates a new idea, appears in feed
- Comments: add top-level comment, reply (nested), vote on a comment
- Idea Status & Tags: tag chips filter correctly, status badge displays correctly

## 4. Tech Stack (planned)
- Python
- `playwright` (Python) + `pytest` + `pytest-playwright` for test running/fixtures
- Separate project/folder from the React app — own `requirements.txt` / virtual environment, not mixed into the frontend repo

## 5. Approach
- Tests run against the frontend dev server (e.g. `http://localhost:5173`) once it exists.
- One test file per feature area (feed, post detail, create post, comments, status/tags), mapping to the checklist in `ralph/init_front/PRD.md` section 6.
- Each PRD checkbox item in the frontend PRD should have a corresponding E2E test asserting it works end-to-end in a real browser.

## 6. Dependencies
- Requires the React frontend (`ralph/init_front`) to be built first — these are E2E tests against a running app, not something that can run standalone.

## 7. Next Steps (when resumed)
- Scaffold the Python project (`requirements.txt`, `pytest.ini` or `pyproject.toml`, `conftest.py` with a `base_url` fixture, `tests/` folder).
- Write test stubs for each feature area listed in Scope above.
- Wire into the workflow so tests are run after frontend features are implemented, to confirm each PRD checklist item actually works in-browser.
