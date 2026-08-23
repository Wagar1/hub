from playwright.sync_api import Page, expect


def test_achievements_section_shows_on_profile(page: Page, sign_in):
    """GM-002: achievements section renders on a profile with group unlock counts."""
    sign_in(page, "sign-in-as-u1")  # Vugar Eyvazov, author of idea-1

    page.goto("/u/u1")

    expect(page.get_by_test_id("achievements-section")).to_be_visible()
    expect(page.get_by_test_id("achievement-group-getting_started")).to_be_visible()
    # Vugar authored idea-1, so "İlk İdeya" should be unlocked.
    expect(page.get_by_test_id("badge-ilk-ideya")).to_have_attribute("data-unlocked", "true")


def test_locked_badge_shows_progress(page: Page, sign_in):
    """GM-001/GM-002: a locked progressive badge shows its current progress toward the threshold."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/u/u1")

    badge = page.get_by_test_id("badge-idea-muellifi")
    expect(badge).to_have_attribute("data-unlocked", "false")
    expect(badge).to_contain_text("1/5")


def test_achievements_visible_on_other_peoples_profiles(page: Page, sign_in):
    """GM-002: achievements are visible on any profile, not just your own."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/u/u2")

    expect(page.get_by_test_id("achievements-section")).to_be_visible()


def test_user_menu_shows_achievements_count_and_links_to_profile(page: Page, sign_in):
    """GM-004: user menu shows an unlocked count and links to the signed-in user's own profile."""
    sign_in(page, "sign-in-as-u1")

    page.get_by_test_id("user-menu-trigger").click()
    expect(page.get_by_test_id("user-menu-achievements-count")).to_contain_text("açıldı")

    page.get_by_test_id("user-menu-achievements-link").click()

    expect(page.get_by_test_id("profile-name")).to_have_text("Vugar Eyvazov")
    expect(page.get_by_test_id("achievements-section")).to_be_visible()


def test_category_creator_badge_unlocks_on_create(page: Page, sign_in):
    """GM-003: creating a category unlocks the Kateqoriya Yaradıcısı badge for its creator."""
    sign_in(page, "sign-in-as-u3")  # Nariman Nehmedov

    page.get_by_test_id("sidebar-create-category").click()
    page.get_by_test_id("create-category-name").fill("Marketinq")
    page.get_by_test_id("create-category-description").fill("Marketinqlə bağlı ideyalar.")
    page.get_by_test_id("create-category-submit").click()

    page.get_by_test_id("user-menu-trigger").click()
    page.get_by_test_id("user-menu-achievements-link").click()

    badge = page.get_by_test_id("badge-kateqoriya-yaradicisi")
    expect(badge).to_have_attribute("data-unlocked", "true")
