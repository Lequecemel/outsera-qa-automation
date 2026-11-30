class CartPage {
  constructor(page) {
    this.page = page;
  }

  async startCheckout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}

module.exports = { CartPage };
