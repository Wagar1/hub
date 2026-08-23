import re

from playwright.sync_api import Page, expect


def test_moderation_forbidden_for_non_moderator(page: Page, sign_in):
    """Only a moderator can access the moderation page; others see a forbidden message."""
    sign_in(page, "sign-in-as-u2")

    page.goto("/moderation")

    expect(page.get_by_test_id("moderation-forbidden")).to_be_visible()


def test_moderator_registers_a_session_with_defaults(page: Page, sign_in):
    """A moderator can register a session by just clicking submit, keeping the pre-filled next-Monday/10:00/Chill Room defaults."""
    sign_in(page, "sign-in-as-u1")

    page.get_by_test_id("nav-moderation").click()
    expect(page.get_by_test_id("moderation-page")).to_be_visible()

    page.get_by_test_id("register-submit").click()

    expect(page.get_by_test_id("register-confirmation")).to_be_visible()
    expect(page).to_have_url(re.compile(r"/session/session-\d+$"))
    expect(page.get_by_test_id("session-detail-title")).to_have_text("Weekly Show & Tell")


def test_moderator_sees_last_session_date_presenters_and_can_enter_it(page: Page, sign_in):
    """The moderation page shows the last session's date and presenters directly, and links into it."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/moderation")

    expect(page.get_by_test_id("last-session-card")).to_be_visible()
    expect(page.get_by_test_id("last-session-link")).to_have_text("2026-07-15")
    expect(page.get_by_test_id("last-session-presenters")).to_contain_text("Vugar Eyvazov")

    page.get_by_test_id("last-session-link").click()

    expect(page.get_by_test_id("session-detail-title")).to_have_text("Q2 Retrospective Session")
    expect(page.get_by_test_id("participation-participation-2-presenter")).to_contain_text("Vugar Eyvazov")


def test_moderator_sees_presenters_on_upcoming_sessions_list(page: Page, sign_in):
    """The upcoming sessions list on the moderation page shows presenter names directly, not just a count."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/moderation")

    expect(page.get_by_test_id("moderation-session-session-3-presenters")).to_contain_text("Nariman Nehmedov")


def test_moderator_can_stop_then_delete_an_upcoming_session(page: Page, sign_in):
    """A moderator can stop (cancel) an upcoming session, then delete it."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/moderation")
    expect(page.get_by_test_id("moderation-session-session-3")).to_be_visible()

    page.get_by_test_id("stop-session-session-3").click()
    page.locator(".ant-popconfirm").get_by_role("button", name="Stop").click()
    expect(page.get_by_test_id("moderation-session-session-3").get_by_text("Cancelled")).to_be_visible()

    page.get_by_test_id("delete-session-session-3").click()
    page.locator(".ant-popconfirm").get_by_role("button", name="Delete").click()
    expect(page.get_by_test_id("moderation-session-session-3")).to_have_count(0)
