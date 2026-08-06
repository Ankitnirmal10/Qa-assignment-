class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productTitles = page.locator('[data-test="product-title"]');
    this.cartQuantity = page.locator('[data-test="product-quantity"]');
    this.proceedToCheckout = page.locator('[data-test="proceed-1"]');
    this.emptyMessage = page.getByText(/cart is empty|there are no items/i);
  }

  async goto() {
    await this.page.goto('/checkout');
  }

  async proceed() {
    await this.proceedToCheckout.click();
  }

  async lineCount() {
    return this.productTitles.count();
  }
}

module.exports = { CartPage };
