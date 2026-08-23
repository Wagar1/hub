# SOCAR Tech Innovation Hub — E2E Tests

Playwright (Python) end-to-end tests for the `frontend/` app. Manually writable/runnable — plain pytest, no custom framework.

## Setup

```bash
python -m venv .venv
.venv/Scripts/activate        # Windows
pip install -r requirements.txt
playwright install chromium
```

## Run

Start the frontend dev server first (in `../frontend`, `npm run dev`), then:

```bash
pytest
```

Base URL defaults to `http://localhost:5173` (set in `pytest.ini`). Override with `pytest --base-url http://localhost:PORT`.

## Structure

- `tests/test_feed.py` — feed listing, sorting, tag filtering, status badges
- `tests/test_detail.py` — idea detail view, voting on an idea
- `tests/test_comments.py` — nested comment threads, adding/replying/voting on comments
- `tests/test_create_idea.py` — new idea form, validation

Each test maps to a story in `../ralph/playwright_tests/stories.json`.
