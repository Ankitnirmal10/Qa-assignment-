class AccountInvoicesPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.myInvoices = page.locator('[data-test="nav-my-invoices"]');
    this.invoiceRows = page.locator('table tbody tr, [data-test="invoice-number"]');
    this.profile = page.locator('[data-test="nav-profile"], [data-test="nav-my-account"]');
  }

  async openMyInvoices() {
    await this.navMenu.click();
    await this.myInvoices.click();
  }

  async goto() {
    await this.page.goto('/account/invoices');
  }

  async expectAtLeastOneInvoice() {
    const row = this.page.locator('table tbody tr').filter({ hasText: /INV-/i }).first();
    await row.waitFor({ state: 'visible', timeout: 30_000 });
  }
}

module.exports = { AccountInvoicesPage };
