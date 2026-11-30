class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(
      process.env.E2E_BASE_URL || "https://www.saucedemo.com",
    );
  }

  async login(username, password) {
    await this.page.locator("#user-name").fill(username);
    await this.page.locator("#password").fill(password);
    await this.page.locator("#login-button").click();
  }

  async submitWithoutCredentials() {
    await this.page.locator("#login-button").click();
  }

  errorMessage() {
    return this.page.locator('[data-test="error"]');
  }
}

module.exports = { LoginPage };
