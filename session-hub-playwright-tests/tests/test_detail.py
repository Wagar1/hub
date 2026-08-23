from playwright.sync_api import Page, expect


def test_past_session_shows_completed_status(page: Page, sign_in):
    """A past session's detail page shows full info and a Completed marker."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/session/session-1")

    expect(page.get_by_test_id("session-detail-title")).to_have_text("Claude AI: An Introduction")
    expect(page.get_by_test_id("session-detail-status")).to_have_text("Completed")
    expect(page.get_by_text("Chill Room")).to_be_visible()


def test_upcoming_session_shows_presenters(page: Page, sign_in):
    """The detail page shows the presenter count and lists who's presenting, visible to everyone (including moderators)."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/session/session-3")

    expect(page.get_by_test_id("session-detail-status")).to_have_text("Upcoming")
    expect(page.get_by_test_id("session-detail-presenter-count")).to_contain_text("1")
    expect(page.get_by_test_id("participation-participation-3-title")).to_have_text("GitLab CI/CD")
    expect(page.get_by_test_id("participation-participation-3-presenter")).to_contain_text("Nariman Nehmedov")


def test_unknown_session_shows_not_found(page: Page, sign_in):
    """Navigating to a nonexistent session id shows a not-found state."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/session/does-not-exist")

    expect(page.get_by_test_id("session-not-found")).to_be_visible()
