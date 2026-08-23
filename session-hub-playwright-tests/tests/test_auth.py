from playwright.sync_api import Page, expect


def test_unauthenticated_visitor_sees_sign_in_gate(page: Page):
    """Unauthenticated visitors see the sign-in page instead of the app."""
    page.goto("/")

    expect(page.get_by_test_id("sign-in-page")).to_be_visible()
    expect(page.get_by_text("Test Mode")).to_be_visible()


def test_signing_in_as_moderator_shows_moderation_nav(page: Page, sign_in):
    """Only Vugar Eyvazov (moderator) sees the Moderation nav button."""
    sign_in(page, "sign-in-as-u1")

    expect(page.get_by_test_id("sign-in-page")).to_have_count(0)
    expect(page.get_by_test_id("nav-moderation")).to_be_visible()


def test_signing_in_as_employee_hides_moderation_nav(page: Page, sign_in):
    """A non-moderator employee does not see the Moderation nav button."""
    sign_in(page, "sign-in-as-u2")

    expect(page.get_by_test_id("sign-in-page")).to_have_count(0)
    expect(page.get_by_test_id("nav-moderation")).to_have_count(0)


def test_header_shows_identity_and_sign_out_returns_to_gate(page: Page, sign_in):
    """User menu shows the signed-in identity; sign-out returns to the sign-in gate."""
    sign_in(page, "sign-in-as-u1")

    page.get_by_test_id("user-menu-trigger").click()
    expect(page.get_by_test_id("user-menu-identity")).to_contain_text("Vugar Eyvazov")

    page.get_by_test_id("user-menu-sign-out").click()

    expect(page.get_by_test_id("sign-in-page")).to_be_visible()


def test_session_persists_across_reload(page: Page, sign_in):
    """Signed-in identity survives a full page reload."""
    sign_in(page, "sign-in-as-u3")

    page.reload()

    expect(page.get_by_test_id("sign-in-page")).to_have_count(0)
    page.get_by_test_id("user-menu-trigger").click()
    expect(page.get_by_test_id("user-menu-identity")).to_contain_text("Nariman Nehmedov")
