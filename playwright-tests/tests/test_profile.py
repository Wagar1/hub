from playwright.sync_api import Page, expect


def test_clicking_author_navigates_to_profile(page: Page, sign_in):
    """UP-007: clicking an author's name navigates to their profile page."""
    sign_in(page)

    page.get_by_test_id("author-link-u1").first.click()

    expect(page.get_by_test_id("profile-page")).to_be_visible()
    expect(page.get_by_test_id("profile-name")).to_have_text("Vugar Eyvazov")


def test_profile_page_shows_identity_and_activity(page: Page, sign_in):
    """UP-008: profile page shows identity, corporate info, ideas, comments, and stats."""
    sign_in(page)
    page.goto("/u/u1")

    expect(page.get_by_test_id("profile-name")).to_have_text("Vugar Eyvazov")
    expect(page.get_by_test_id("profile-page")).to_contain_text("Backend Engineer")
    expect(page.get_by_test_id("profile-page")).to_contain_text("Digital Product Development")

    expect(page.get_by_test_id("idea-card-idea-1")).to_be_visible()
    expect(page.get_by_test_id("profile-idea-count")).to_contain_text("1")


def test_unknown_profile_id_shows_not_found(page: Page, sign_in):
    """UP-008: visiting an unknown profile id shows a not-found state instead of crashing."""
    sign_in(page)
    page.goto("/u/does-not-exist")

    expect(page.get_by_test_id("profile-not-found")).to_be_visible()
