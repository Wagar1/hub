from playwright.sync_api import Page, expect


def test_feed_lists_ideas_with_full_metadata(page: Page, sign_in):
    """PW-001: feed renders idea cards with title, author, tags, votes, comment count."""
    sign_in(page)
    expect(page.get_by_test_id("idea-feed")).to_be_visible()

    card = page.get_by_test_id("idea-card-idea-1")
    expect(card).to_be_visible()
    expect(card.get_by_test_id("idea-idea-1-title-link")).to_have_text(
        "Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan"
    )
    expect(card.get_by_test_id("idea-idea-1-votes")).to_have_text("12")
    expect(card.get_by_test_id("idea-idea-1-meta")).to_contain_text("Vugar Eyvazov")
    expect(card.get_by_test_id("idea-idea-1-meta")).to_contain_text("2")
    expect(card.get_by_text("workflow", exact=True)).to_be_visible()


def test_sort_new_shows_most_recent_first(page: Page, sign_in):
    """PW-002: default 'New' sort orders by createdAt descending."""
    sign_in(page)
    titles = page.get_by_test_id("idea-feed").locator("h4").all_inner_texts()
    assert titles == [
        "Unified Exam Platform — Consolidate Assessment Logic Across Internal Apps",
        "Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan",
    ]


def test_sort_top_orders_by_votes_desc(page: Page, sign_in):
    """PW-002: 'Top' sort orders by vote count descending."""
    sign_in(page)
    # antd renders the radio's native input off-screen for accessibility and
    # styles the visible label separately, so click the visible label text.
    page.get_by_test_id("sort-control").get_by_text("Populyar", exact=True).click()
    titles = page.get_by_test_id("idea-feed").locator("h4").all_inner_texts()
    assert titles == [
        "Unified Exam Platform — Consolidate Assessment Logic Across Internal Apps",
        "Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan",
    ]


def test_sort_discussed_orders_by_comment_count_desc(page: Page, sign_in):
    """PW-002: 'Most Discussed' sort orders by comment count descending."""
    sign_in(page)
    page.get_by_test_id("sort-control").get_by_text("Ən çox müzakirə olunan", exact=True).click()
    titles = page.get_by_test_id("idea-feed").locator("h4").all_inner_texts()
    assert titles == [
        "Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan",
        "Unified Exam Platform — Consolidate Assessment Logic Across Internal Apps",
    ]


def test_tag_chip_filters_feed(page: Page, sign_in):
    """PW-003 / PW-011: clicking a tag chip filters the feed to that tag, clear removes it."""
    sign_in(page)
    page.get_by_test_id("idea-card-idea-1").get_by_text("workflow", exact=True).click()

    expect(page.get_by_test_id("active-tag-filter")).to_contain_text("workflow")
    expect(page.get_by_test_id("idea-card-idea-1")).to_be_visible()
    expect(page.get_by_test_id("idea-card-idea-2")).to_have_count(0)

    page.get_by_test_id("clear-tag-filter").click()
    expect(page.get_by_test_id("idea-card-idea-2")).to_be_visible()


def test_status_badge_visible_on_each_idea(page: Page, sign_in):
    """PW-012: status badge is visible per idea."""
    sign_in(page)
    expect(page.get_by_test_id("idea-card-idea-1").get_by_text("Təklif olunub")).to_be_visible()
    expect(page.get_by_test_id("idea-card-idea-2").get_by_text("Təklif olunub")).to_be_visible()
