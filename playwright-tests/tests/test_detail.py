import re

from playwright.sync_api import Page, expect


def test_idea_detail_shows_full_content(page: Page, sign_in):
    """PW-004: opening an idea shows full description, author, tags, and status."""
    sign_in(page)
    page.get_by_test_id("idea-idea-1-title-link").click()

    expect(page).to_have_url(re.compile(r"/idea/idea-1$"))
    expect(page.get_by_test_id("idea-detail-title")).to_have_text(
        "Workflow Automation Platform (like Nintex) — Build & Sell in Azerbaijan"
    )
    expect(page.get_by_test_id("idea-detail-description")).to_contain_text(
        "no strong local competitor"
    )
    expect(page.get_by_test_id("idea-detail").get_by_text("Təklif olunub")).to_be_visible()
    expect(page.get_by_test_id("idea-detail").get_by_text("workflow", exact=True)).to_be_visible()


def test_voting_on_idea_updates_count(page: Page, sign_in):
    """PW-005: upvote/downvote on the detail page updates the displayed vote count."""
    sign_in(page)
    page.goto("/idea/idea-2")

    votes = page.get_by_test_id("idea-idea-2-votes")
    expect(votes).to_have_text("20")

    page.get_by_test_id("idea-idea-2-upvote").click()
    expect(votes).to_have_text("21")

    page.get_by_test_id("idea-idea-2-downvote").click()
    page.get_by_test_id("idea-idea-2-downvote").click()
    expect(votes).to_have_text("19")
