import pytest
from playwright.sync_api import Page


@pytest.fixture
def sign_in():
    """Returns a helper to sign in as a preset mock account before exercising the app."""

    def _sign_in(page: Page, user_testid: str = "sign-in-as-u1") -> None:
        page.goto("/")
        page.get_by_test_id(user_testid).click()

    return _sign_in
