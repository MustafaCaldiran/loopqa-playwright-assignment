const { expect } = require("@playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page
      .locator(
        'input[type="email"], input[name*="email" i], input[placeholder*="email" i]'
      )
      .first();
    this.password = page.locator('input[type="password"]').first();
    this.loginButton = page.getByRole("button", {
      name: /log in|login|sign in|sign-in/i,
    });
  }

  async goto() {
    await this.page.goto("/", { waitUntil: "domcontentloaded" });
  }

  async login(email, password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.loginButton.click();
  }

  async waitForBoardHome() {
    const boardButtons = this.page.getByRole("button", {
      name: /web application|mobile application/i,
    });
    const boardTabs = this.page.getByRole("tab", {
      name: /web application|mobile application/i,
    });
    const columns = this.page.getByRole("heading", {
      name: /to do|in progress|done/i,
    });
    const webAppHeading = this.page.locator(
      "//h1[normalize-space(text())='Web Application']"
    );

    await expect
      .poll(
        async () => {
          const count =
            (await boardButtons.count()) +
            (await boardTabs.count()) +
            (await columns.count()) +
            (await webAppHeading.count());
          return count;
        },
        { timeout: 10_000 }
      )
      .toBeGreaterThan(0);
  }

  async fillEmail(value) {
    if (await this.email.isVisible().catch(() => false)) {
      await this.email.fill(value);
      return;
    }

    const anyText = this.page.getByRole("textbox").first();
    await anyText.fill(value);
  }

  async fillPassword(value) {
    if (await this.password.isVisible().catch(() => false)) {
      await this.password.fill(value);
      return;
    }

    const byLabel = this.page.getByLabel(/password/i).first();
    if (await byLabel.isVisible().catch(() => false)) {
      await byLabel.fill(value);
      return;
    }

    const byPlaceholder = this.page.getByPlaceholder(/password/i).first();
    await byPlaceholder.fill(value);
  }
}

module.exports = { LoginPage };
