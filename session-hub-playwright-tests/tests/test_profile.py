from playwright.sync_api import Page, expect


def test_profile_shows_identity_and_stats(page: Page, sign_in):
    """Profile shows identity and stats derived from the signed-in user's presented sessions."""
    sign_in(page, "sign-in-as-u1")

    page.get_by_test_id("user-menu-trigger").click()
    page.get_by_test_id("user-menu-profile-link").click()

    expect(page.get_by_test_id("profile-name")).to_have_text("Vugar Eyvazov")
    expect(page.get_by_test_id("profile-session-count")).to_contain_text("2")
    expect(page.get_by_test_id("profile-upcoming-count")).to_contain_text("0")


def test_profile_lists_past_sessions(page: Page, sign_in):
    """Profile lists the signed-in user's past presented sessions; Vugar has none upcoming."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/profile")

    expect(page.get_by_test_id("session-card-session-1")).to_be_visible()
    expect(page.get_by_test_id("session-card-session-2")).to_be_visible()
    expect(page.get_by_text("No upcoming sessions")).to_be_visible()


def test_nariman_profile_shows_upcoming_session(page: Page, sign_in):
    """Nariman Nehmedov's profile shows his upcoming GitLab CI/CD presentation."""
    sign_in(page, "sign-in-as-u3")

    page.goto("/profile")

    expect(page.get_by_test_id("profile-upcoming-count")).to_contain_text("1")
    expect(page.get_by_test_id("session-card-session-3")).to_be_visible()
