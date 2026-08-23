from playwright.sync_api import Page, expect


def test_achievements_unlocked_from_seed_activity(page: Page, sign_in):
    """Badges unlock correctly based on the signed-in user's session activity."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/profile")

    expect(page.get_by_test_id("achievements-section")).to_be_visible()
    expect(page.get_by_test_id("badge-first_session")).to_have_attribute("data-unlocked", "true")
    expect(page.get_by_test_id("badge-early_bird")).to_have_attribute("data-unlocked", "true")


def test_locked_progressive_badges_show_progress(page: Page, sign_in):
    """Locked progressive badges show current/target progress (Vugar has presented 2 of the seeded sessions)."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/profile")

    regular = page.get_by_test_id("badge-regular_presenter")
    expect(regular).to_have_attribute("data-unlocked", "false")
    expect(regular).to_contain_text("2/3")

    veteran = page.get_by_test_id("badge-show_and_tell_veteran")
    expect(veteran).to_have_attribute("data-unlocked", "false")
    expect(veteran).to_contain_text("2/5")


def test_achievements_grouped(page: Page, sign_in):
    """Achievements are organized by group on the profile page."""
    sign_in(page, "sign-in-as-u1")

    page.goto("/profile")

    expect(page.get_by_test_id("achievement-group-getting_started")).to_be_visible()
    expect(page.get_by_test_id("achievement-group-contribution")).to_be_visible()
    expect(page.get_by_test_id("achievement-group-recognition")).to_be_visible()
