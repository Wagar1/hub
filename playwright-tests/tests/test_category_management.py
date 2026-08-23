import re

from playwright.sync_api import Page, expect


def test_left_sidebar_lists_categories_and_navigates(page: Page, sign_in):
    """CH-006: left sidebar lists categories and clicking one navigates to its hub."""
    sign_in(page)

    expect(page.get_by_test_id("category-sidebar")).to_be_visible()
    expect(page.get_by_test_id("sidebar-category-digitalization")).to_be_visible()

    page.get_by_test_id("sidebar-category-digitalization").locator("a").click()

    expect(page.get_by_role("heading", name="Rəqəmsallaşma")).to_be_visible()


def test_sidebar_join_leave_toggle(page: Page, sign_in):
    """CH-006/CH-009: sidebar star toggle subscribes/unsubscribes a category."""
    sign_in(page)

    toggle = page.get_by_test_id("sidebar-category-automation-toggle")
    expect(toggle).to_have_text("☆")

    toggle.click()
    expect(toggle).to_have_text("★")

    toggle.click()
    expect(toggle).to_have_text("☆")


def test_digitalization_subscribed_by_default(page: Page, sign_in):
    """CH-013: Digitalization is subscribed by default for a fresh browser."""
    sign_in(page)

    expect(page.get_by_test_id("sidebar-category-digitalization-toggle")).to_have_text("★")


def test_right_sidebar_tag_browser_filters_feed(page: Page, sign_in):
    """CH-008: right sidebar lists tags and clicking one filters the feed."""
    sign_in(page)

    expect(page.get_by_test_id("tag-sider")).to_be_visible()
    page.get_by_test_id("tag-sider-tag-workflow").click()

    expect(page).to_have_url(re.compile(r"tag=workflow"))
    expect(page.get_by_test_id("active-tag-filter")).to_contain_text("workflow")


def test_header_search_shows_trending_and_navigates(page: Page, sign_in):
    """CH-010/CH-014: header search opens a trending panel; clicking an entry navigates to the hub."""
    sign_in(page)

    page.get_by_test_id("header-search").click()
    expect(page.get_by_test_id("header-search-panel")).to_be_visible()

    page.get_by_test_id("header-search-trending-digitalization").click()
    expect(page.get_by_role("heading", name="Rəqəmsallaşma")).to_be_visible()


def test_popular_link_sorts_by_top(page: Page, sign_in):
    """CH-015: Populyar sidebar link opens /all pre-sorted by votes."""
    sign_in(page)

    page.get_by_test_id("sidebar-popular-link").click()

    titles = page.get_by_test_id("idea-feed").locator("h4").all_inner_texts()
    assert titles == [
        "Unified Exam Platform — Consolidate Assessment Logic Across Internal Apps",
        "Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan",
    ]


def test_manage_categories_only_joined_filter(page: Page, sign_in):
    """CH-004/CH-012: manage-categories page defaults to only-joined and can be toggled."""
    sign_in(page)
    page.get_by_test_id("manage-categories-link").click()

    expect(page.get_by_test_id("only-joined-filter")).to_be_checked()
    expect(page.get_by_test_id("category-row-digitalization")).to_be_visible()
    expect(page.get_by_test_id("category-row-automation")).to_have_count(0)

    page.get_by_test_id("only-joined-filter").uncheck()
    expect(page.get_by_test_id("category-row-automation")).to_be_visible()


def test_manage_categories_search_filters_list(page: Page, sign_in):
    """CH-004: search box on manage-categories narrows the list by name."""
    sign_in(page)
    page.goto("/categories")
    page.get_by_test_id("only-joined-filter").uncheck()

    page.get_by_test_id("category-search").fill("Mədəniyyət")

    expect(page.get_by_test_id("category-row-culture")).to_be_visible()
    expect(page.get_by_test_id("category-row-automation")).to_have_count(0)


def test_create_category_flow(page: Page, sign_in):
    """CH-011: creating a category with name/description/visibility navigates to its hub."""
    sign_in(page)

    page.get_by_test_id("sidebar-create-category").click()

    page.get_by_test_id("create-category-name").fill("Təhlükəsizlik")
    page.get_by_test_id("create-category-description").fill(
        "Təhlükəsizliklə bağlı ideyalar üçün kateqoriya."
    )
    page.get_by_test_id("create-category-visibility-restricted").click()
    page.get_by_test_id("create-category-submit").click()

    expect(page.get_by_role("heading", name="Təhlükəsizlik")).to_be_visible()
    expect(page.get_by_test_id("sidebar-category-tehlukesizlik")).to_be_visible()
