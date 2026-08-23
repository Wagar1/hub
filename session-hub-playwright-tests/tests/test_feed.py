import re

from playwright.sync_api import Page, expect


def test_home_redirects_to_current_upcoming_session(page: Page, sign_in):
    """Employees land directly on the description of the current (soonest upcoming) session."""
    sign_in(page, "sign-in-as-u2")

    expect(page).to_have_url(re.compile(r"/session/session-3$"))
    expect(page.get_by_test_id("session-detail-title")).to_have_text("Weekly Show & Tell")
