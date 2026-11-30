const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const { InventoryPage } = require("../pages/InventoryPage");
const { CartPage } = require("../pages/CartPage");
const { CheckoutPage } = require("../pages/CheckoutPage");

When("I add the first product to the cart", async function () {
  this.inventoryPage = new InventoryPage(this.page);

  await this.inventoryPage.addFirstProductToCart();

  await expect(this.inventoryPage.cartBadge()).toHaveText("1");
});

When("I open the cart and start checkout", async function () {
  await this.inventoryPage.openCart();

  this.cartPage = new CartPage(this.page);
  await this.cartPage.startCheckout();

  this.checkoutPage = new CheckoutPage(this.page);

  await expect(this.checkoutPage.firstNameField()).toBeVisible();
});

When(
  "I complete checkout with first name {string}, last name {string}, and postal code {string}",
  async function (first, last, zip) {
    await this.checkoutPage.fillCustomerInformation(first, last, zip);
    await this.checkoutPage.continueCheckout();
  },
);

When("I continue and finish the order", async function () {
  await expect(this.checkoutPage.summaryInfo()).toBeVisible();
  await this.checkoutPage.finishOrder();
});

Then("I should see the order confirmation", async function () {
  await expect(this.checkoutPage.confirmation()).toHaveText(
    "Thank you for your order!",
  );
});

When("I submit checkout with blank customer information", async function () {
  await this.checkoutPage.continueCheckout();
});

Then("I should see a checkout validation error", async function () {
  await expect(this.checkoutPage.errorMessage()).toBeVisible();
  await expect(this.checkoutPage.errorMessage()).toContainText(
    "First Name is required",
  );
});
