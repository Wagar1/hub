import re
from pathlib import Path

from playwright.sync_api import Page, expect

TINY_PNG = bytes.fromhex(
    "89504e470d0a1a0a0000000d494844520000000100000001080600000"
    "01f15c4890000000a49444154789c6360000002000155273de50000000049454e44ae426082"
)


def _start_new_idea(page: Page, sign_in) -> None:
    sign_in(page)
    page.get_by_test_id("nav-new-idea").click()
    page.get_by_test_id("new-idea-title").fill("Rich content test idea")
    page.get_by_test_id("new-idea-category").click()
    page.get_by_text("Rəqəmsallaşma", exact=True).click()


def test_bold_button_bolds_the_selection_live(page: Page, sign_in):
    """RE-001: bold toolbar button formats the selected text immediately (no raw syntax shown)."""
    _start_new_idea(page, sign_in)

    editor = page.get_by_test_id("new-idea-description")
    editor.click()
    page.keyboard.type("hello")
    page.keyboard.press("Control+A")
    page.get_by_test_id("rte-bold").click()

    expect(editor.locator("b, strong")).to_have_text("hello")
    expect(editor).not_to_contain_text("**hello**")


def test_table_button_inserts_a_table(page: Page, sign_in):
    """RE-002: table toolbar button inserts an actual table element."""
    _start_new_idea(page, sign_in)

    page.get_by_test_id("new-idea-description").click()
    page.get_by_test_id("rte-table").click()

    expect(page.get_by_test_id("new-idea-description").locator("table")).to_be_visible()


def test_image_button_embeds_an_image(page: Page, sign_in, tmp_path: Path):
    """RE-003: image toolbar button embeds the selected file as an <img> with a data URL."""
    _start_new_idea(page, sign_in)

    image_path = tmp_path / "tiny.png"
    image_path.write_bytes(TINY_PNG)

    page.get_by_test_id("new-idea-description").click()
    with page.expect_file_chooser() as chooser_info:
        page.get_by_test_id("rte-image").click()
    chooser_info.value.set_files(str(image_path))

    img = page.get_by_test_id("new-idea-description").locator("img")
    expect(img).to_be_visible()
    expect(img).to_have_attribute("src", re.compile(r"^data:image/png;base64,"))


def test_code_block_button_inserts_empty_styled_block(page: Page, sign_in):
    """Code block button inserts a <pre><code> block with no placeholder wording."""
    _start_new_idea(page, sign_in)

    page.get_by_test_id("new-idea-description").click()
    page.get_by_test_id("rte-code-block").click()

    code_block = page.get_by_test_id("new-idea-description").locator("code.code-block")
    expect(code_block).to_be_visible()
    expect(code_block).not_to_contain_text("kod bloku")


def test_detail_page_renders_formatted_content(page: Page, sign_in):
    """RE-004: idea detail page renders the rich content (bold, table, image) as real HTML."""
    _start_new_idea(page, sign_in)

    editor = page.get_by_test_id("new-idea-description")
    editor.click()
    page.keyboard.type("bold text")
    page.keyboard.press("Control+A")
    page.get_by_test_id("rte-bold").click()
    page.keyboard.press("End")
    page.get_by_test_id("rte-table").click()

    page.get_by_test_id("new-idea-submit").click()

    description = page.get_by_test_id("idea-detail-description")
    expect(description.locator("b, strong", has_text="bold text")).to_be_visible()
    expect(description.locator("table")).to_be_visible()
