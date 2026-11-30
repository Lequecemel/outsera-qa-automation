class CheckoutPage {
  constructor(page) {
    this.page = page;
  }
  firstNameField() {
    return this.page.locator('[data-test="firstName"]');
  }
  async fillCustomerInformation(firstName, lastName, postalCode) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
  }
  async continueCheckout() {
    await this.page.locator('[data-test="continue"]').click();
  }
  async finishOrder() {
    await this.page.locator('[data-test="finish"]').click();
  }
  summaryInfo() {
    return this.page.locator(".summary_info");
  }
  errorMessage() {
    return this.page.locator('[data-test="error"]');
  }
  confirmation() {
    return this.page.locator(".complete-header");
  }
}
module.exports = { CheckoutPage };
