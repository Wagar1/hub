from playwright.sync_api import Page, expect


def test_creating_an_idea_adds_it_to_the_feed(page: Page, sign_in):
    """PW-007: submitting the create-idea form adds the new idea and it appears in the feed."""
    sign_in(page)
    page.get_by_test_id("nav-new-idea").click()

    page.get_by_test_id("new-idea-title").fill("Shared component library")
    page.get_by_test_id("new-idea-description").fill(
        "A shared internal component library so every team stops rebuilding the same buttons."
    )
    page.get_by_test_id("new-idea-category").click()
    page.get_by_text("Avtomatlaşdırma", exact=True).click()
    page.get_by_test_id("new-idea-submit").click()

    expect(page.get_by_test_id("idea-detail-title")).to_have_text("Shared component library")

    # Client-side navigation (not page.goto) so the in-memory mock store is preserved
    page.get_by_test_id("nav-home").click()
    expect(page.get_by_text("Shared component library")).to_be_visible()


def test_create_idea_requires_title_and_description(page: Page, sign_in):
    """PW-007: form validates required fields before allowing submission."""
    sign_in(page)
    page.goto("/new")
    page.get_by_test_id("new-idea-submit").click()

    expect(page.get_by_text("Başlıq mütləqdir")).to_be_visible()
    expect(page.get_by_text("Təsvir mütləqdir")).to_be_visible()
    expect(page.get_by_text("Kateqoriya seçilməlidir")).to_be_visible()
