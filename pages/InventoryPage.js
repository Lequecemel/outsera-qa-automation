class InventoryPage {
  constructor(page) {
    this.page = page;
  }

  title() {
    return this.page.locator(".title");
  }

  async addFirstProductToCart() {
    await this.page
      .locator(".inventory_item")
      .first()
      .locator("button")
      .click();
  }

  async openCart() {
    await this.page.locator(".shopping_cart_link").click();
  }

  cartBadge() {
    return this.page.locator(".shopping_cart_badge");
  }
}

module.exports = { InventoryPage };
