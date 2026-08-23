from playwright.sync_api import Page, expect


def test_present_at_a_session(page: Page, sign_in):
    """Any signed-in employee can subscribe to present a fixed 10-minute slot, and appears in the presenter list."""
    sign_in(page, "sign-in-as-u4")  # Farman Farmanov, not yet presenting in session-3

    page.goto("/session/session-3")

    page.get_by_test_id("participate-title").fill("A Quick Look at Our New Dashboards")
    page.get_by_test_id("participate-description").fill("Sharing the new internal dashboards we built.")
    page.get_by_test_id("participate-submit").click()

    expect(page.get_by_test_id("participate-confirmation")).to_be_visible()
    expect(page.get_by_test_id("already-participating")).to_contain_text("A Quick Look at Our New Dashboards")
    new_item = page.locator('[data-testid$="-title"]', has_text="A Quick Look at Our New Dashboards")
    expect(new_item).to_be_visible()


def test_withdraw_from_a_session(page: Page, sign_in):
    """A presenter can withdraw their own presentation from the presenter list, then present again."""
    sign_in(page, "sign-in-as-u4")

    page.goto("/session/session-3")
    page.get_by_test_id("participate-title").fill("Temporary Talk")
    page.get_by_test_id("participate-description").fill("This will be withdrawn.")
    page.get_by_test_id("participate-submit").click()

    expect(page.get_by_test_id("already-participating")).to_be_visible()

    row = page.locator(".ant-list-item", has_text="Temporary Talk")
    row.get_by_role("button", name="Withdraw").click()
    page.locator(".ant-popconfirm").get_by_role("button", name="Withdraw").click()

    expect(page.get_by_test_id("participate-title")).to_be_visible()


def test_presenter_can_edit_title_and_description(page: Page, sign_in):
    """A presenter can edit their own title/description after presenting, without withdrawing."""
    sign_in(page, "sign-in-as-u4")

    page.goto("/session/session-3")
    page.get_by_test_id("participate-title").fill("Draft Talk Title")
    page.get_by_test_id("participate-description").fill("Draft description.")
    page.get_by_test_id("participate-submit").click()

    row = page.locator(".ant-list-item", has_text="Draft Talk Title")
    row.get_by_role("button", name="Edit").click()

    edit_row = page.locator(".ant-list-item", has_text="Title")
    edit_row.get_by_label("Title").fill("Updated Talk Title")
    edit_row.get_by_label("Description").fill("Updated description.")
    edit_row.get_by_role("button", name="Save").click()

    updated_item = page.locator('[data-testid$="-title"]', has_text="Updated Talk Title")
    expect(updated_item).to_be_visible()
    expect(page.get_by_text("Draft Talk Title")).to_have_count(0)
