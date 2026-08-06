const { expect } = require('@playwright/test');

class ProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.addToCart = page.locator('[data-test="add-to-cart"]');
    this.increaseQuantity = page.locator('[data-test="increase-quantity"]');
    this.quantity = page.locator('[data-test="quantity"]');
    this.productName = page.locator('[data-test="product-name"]');
    this.toast = page.locator('#toast-container, .toast-success, [role="alert"]');
  }

  async addProductToCart() {
    await expect(this.addToCart).toBeEnabled({ timeout: 10_000 });
    await this.addToCart.click();
    await this.page.getByText(/product added|added to shopping cart/i).first().waitFor({
      state: 'visible',
      timeout: 10_000,
    }).catch(() => {});
  }

  async setQuantityViaIncrease(times = 1) {
    for (let i = 0; i < times; i += 1) {
      await this.increaseQuantity.click();
    }
  }
}

module.exports = { ProductPage };
