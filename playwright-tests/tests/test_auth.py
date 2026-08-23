import re

from playwright.sync_api import Page, expect


def test_unauthenticated_visitor_sees_sign_in_gate(page: Page):
    """UP-001: unauthenticated visitors see the sign-in page instead of the feed."""
    page.goto("/")

    expect(page.get_by_test_id("sign-in-page")).to_be_visible()
    expect(page.get_by_text("Test Mode")).to_be_visible()
    expect(page.get_by_test_id("idea-feed")).to_have_count(0)


def test_choosing_an_account_signs_in_and_shows_feed(page: Page):
    """UP-002: selecting a preset account signs in and reveals the main app (feed)."""
    page.goto("/")
    expect(page.get_by_test_id("sign-in-as-u1")).to_be_visible()

    page.get_by_test_id("sign-in-as-u1").click()

    expect(page.get_by_test_id("sign-in-page")).to_have_count(0)
    expect(page.get_by_test_id("idea-feed")).to_be_visible()


def test_header_shows_identity_and_sign_out_returns_to_gate(page: Page, sign_in):
    """UP-003: user menu shows the signed-in identity; sign-out returns to the sign-in gate."""
    sign_in(page, "sign-in-as-u1")  # Vugar Eyvazov

    page.get_by_test_id("user-menu-trigger").click()
    expect(page.get_by_test_id("user-menu-identity")).to_contain_text("Vugar Eyvazov")
    expect(page.get_by_test_id("user-menu-identity")).to_contain_text("Digital Product Development")

    page.get_by_test_id("user-menu-sign-out").click()

    expect(page.get_by_test_id("sign-in-page")).to_be_visible()


def test_user_menu_view_profile_link(page: Page, sign_in):
    """UP-003/UP-007: the user menu's 'View Profile' link opens the signed-in user's own profile."""
    sign_in(page, "sign-in-as-u1")  # Vugar Eyvazov

    page.get_by_test_id("user-menu-trigger").click()
    page.get_by_test_id("user-menu-profile-link").click()

    expect(page).to_have_url(re.compile(r"/u/u1$"))
    expect(page.get_by_test_id("profile-name")).to_have_text("Vugar Eyvazov")


def test_new_idea_authored_with_signed_in_identity(page: Page, sign_in):
    """UP-004: submitting a new idea attributes it to the signed-in user's real name."""
    sign_in(page, "sign-in-as-u3")  # Nariman Nehmedov

    page.get_by_test_id("nav-new-idea").click()
    page.get_by_test_id("new-idea-title").fill("Attribution check idea")
    page.get_by_test_id("new-idea-description").fill(
        "Checking the author is attributed correctly."
    )
    page.get_by_test_id("new-idea-category").click()
    page.get_by_text("Avtomatlaşdırma", exact=True).click()
    page.get_by_test_id("new-idea-submit").click()

    expect(page.get_by_test_id("idea-detail").get_by_text("Nariman Nehmedov")).to_be_visible()


def test_new_comment_authored_with_signed_in_identity(page: Page, sign_in):
    """UP-005: submitting a comment attributes it to the signed-in user's real name."""
    sign_in(page, "sign-in-as-u2")  # Firuz Musayev

    page.goto("/idea/idea-2")
    page.get_by_test_id("new-comment-input").fill("Attribution check comment")
    page.get_by_test_id("new-comment-submit").click()

    new_comment = page.locator('[data-testid^="comment-"]', has_text="Attribution check comment")
    expect(new_comment).to_be_visible()
    expect(new_comment.get_by_text("Firuz Musayev")).to_be_visible()


def test_session_persists_across_reload(page: Page, sign_in):
    """UP-006: signed-in identity survives a full page reload."""
    sign_in(page, "sign-in-as-u4")  # Farman Farmanov

    page.reload()

    page.get_by_test_id("user-menu-trigger").click()
    expect(page.get_by_test_id("user-menu-identity")).to_contain_text("Farman Farmanov")
    expect(page.get_by_test_id("sign-in-page")).to_have_count(0)
