from playwright.sync_api import Page, expect


def test_nested_comments_render_under_parent(page: Page, sign_in):
    """PW-006: a reply renders nested (as a DOM descendant) under its parent comment."""
    sign_in(page)
    page.goto("/idea/idea-1")

    parent = page.get_by_test_id("comment-c1")
    expect(parent).to_be_visible()
    nested_reply = parent.get_by_test_id("comment-c2")
    expect(nested_reply).to_be_visible()
    expect(nested_reply).to_contain_text("workflow engine itself")


def test_add_top_level_comment(page: Page, sign_in):
    """PW-008: submitting a top-level comment adds it to the thread immediately."""
    sign_in(page)
    page.goto("/idea/idea-2")

    page.get_by_test_id("new-comment-input").fill("This is a new top-level comment")
    page.get_by_test_id("new-comment-submit").click()

    expect(page.get_by_text("This is a new top-level comment")).to_be_visible()


def test_reply_to_comment_nests_under_it(page: Page, sign_in):
    """PW-009: replying to a comment nests the reply under that specific comment (multi-level)."""
    sign_in(page)
    page.goto("/idea/idea-1")

    page.get_by_test_id("comment-c2-reply-toggle").click()
    page.get_by_test_id("comment-c2-reply-input").fill("Agreed, let's scope down to that")
    page.get_by_test_id("comment-c2-reply-submit").click()

    reply = page.get_by_test_id("comment-c2").get_by_text("Agreed, let's scope down to that")
    expect(reply).to_be_visible()


def test_voting_on_comment_updates_its_count_only(page: Page, sign_in):
    """PW-010: voting on a comment updates only that comment's count."""
    sign_in(page)
    page.goto("/idea/idea-1")

    c1_votes = page.get_by_test_id("comment-c1-votes")
    c2_votes = page.get_by_test_id("comment-c2-votes")
    expect(c1_votes).to_have_text("4")
    expect(c2_votes).to_have_text("6")

    page.get_by_test_id("comment-c1-upvote").click()

    expect(c1_votes).to_have_text("5")
    expect(c2_votes).to_have_text("6")
