class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.navSignIn = page.locator('[data-test="nav-sign-in"]');
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.productCards = page.locator('a.card, .card a[href*="product"], [data-test^="product-"]').filter({
      has: page.locator('h5, .card-title, [data-test="product-name"]'),
    });
    this.searchInput = page.locator('[data-test="search-query"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async openSignIn() {
    await this.navSignIn.click();
  }

  /**
   * Navigate directly to a known in-stock product detail page.
   * @param {string} productId
   */
  async openProductById(productId) {
    await this.page.goto(`/product/${productId}`);
    await this.page.locator('[data-test="add-to-cart"]').waitFor({ state: 'visible', timeout: 15_000 });
  }

  async openFirstInStockProduct() {
    // Fallback when no API id is provided: open first card link on home
    await this.goto();
    const link = this.page.locator('a[href*="/product/"]').first();
    await link.click();
    await this.page.locator('[data-test="add-to-cart"]').waitFor({ state: 'visible', timeout: 15_000 });
  }

  async openProductByName(name) {
    await this.page.getByRole('link', { name }).first().click();
  }

  async openCart() {
    await this.navCart.click();
  }
}

module.exports = { HomePage };
