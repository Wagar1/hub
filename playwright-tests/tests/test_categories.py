import re

from playwright.sync_api import Page, expect


def _create_idea(page: Page, title: str, category_label: str) -> None:
    page.get_by_test_id("nav-new-idea").click()
    page.get_by_test_id("new-idea-title").fill(title)
    page.get_by_test_id("new-idea-description").fill(f"Description for {title}")
    page.get_by_test_id("new-idea-category").click()
    page.get_by_text(category_label, exact=True).click()
    page.get_by_test_id("new-idea-submit").click()


def test_category_badge_navigates_to_hub_page(page: Page, sign_in):
    """CH-002: clicking a category badge navigates to that category's hub page."""
    sign_in(page)

    page.get_by_test_id("category-badge-digitalization").first.click()
    page.wait_for_url(re.compile(r"/c/digitalization$"))

    expect(page.get_by_role("heading", name="Rəqəmsallaşma")).to_be_visible()
    expect(page.get_by_test_id("idea-card-idea-1")).to_be_visible()


def test_hub_page_shows_only_that_categorys_ideas(page: Page, sign_in):
    """CH-003: hub page filters the feed to a single category."""
    sign_in(page)
    _create_idea(page, "Automation-only idea", "Avtomatlaşdırma")

    # Client-side nav via the new idea's own category badge (a page.goto would
    # wipe the in-memory store, per playwright-tests/.claude/CLAUDE.md).
    page.get_by_test_id("category-badge-automation").click()
    page.wait_for_url(re.compile(r"/c/automation$"))
    expect(page.get_by_test_id("idea-feed").get_by_text("Automation-only idea")).to_be_visible()
    expect(page.get_by_test_id("idea-card-idea-1")).to_have_count(0)

    page.get_by_test_id("nav-home").click()
    page.get_by_test_id("category-badge-digitalization").first.click()
    page.wait_for_url(re.compile(r"/c/digitalization$"))
    expect(page.get_by_test_id("idea-card-idea-1")).to_be_visible()
    expect(page.get_by_test_id("idea-feed").get_by_text("Automation-only idea")).to_have_count(0)


def test_all_feed_combines_every_category(page: Page, sign_in):
    """CH-005: /all shows ideas from every category combined."""
    sign_in(page)
    _create_idea(page, "Culture-only idea", "Mədəniyyət")

    page.get_by_test_id("nav-home").click()
    page.get_by_text("Hamısı", exact=True).click()

    expect(page.get_by_test_id("idea-card-idea-1")).to_be_visible()
    expect(page.get_by_text("Culture-only idea")).to_be_visible()


def test_subscribe_toggle_on_hub_page(page: Page, sign_in):
    """CH-009: subscribe/unsubscribe toggle on the category hub page works and persists label state."""
    sign_in(page)
    page.goto("/c/automation")

    toggle = page.get_by_test_id("subscribe-toggle")
    expect(toggle).to_have_text("Qoşul")

    toggle.click()
    expect(toggle).to_have_text("Ayrıl")

    toggle.click()
    expect(toggle).to_have_text("Qoşul")


def test_home_feed_shows_only_subscribed_categories(page: Page, sign_in):
    """CH-010: home feed narrows to subscribed categories once you've subscribed to at least one."""
    sign_in(page)
    _create_idea(page, "Automation home-feed idea", "Avtomatlaşdırma")

    page.get_by_test_id("category-badge-automation").click()
    page.wait_for_url(re.compile(r"/c/automation$"))
    page.get_by_test_id("subscribe-toggle").click()

    page.get_by_test_id("nav-home").click()
    expect(page.get_by_text("Automation home-feed idea")).to_be_visible()
    expect(page.get_by_test_id("idea-card-idea-1")).to_have_count(0)
