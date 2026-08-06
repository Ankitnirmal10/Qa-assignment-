const { expect } = require('@playwright/test');

class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.proceedSignIn = page.locator('[data-test="proceed-2"]');
    this.proceedBilling = page.locator('[data-test="proceed-3"]');
    this.paymentMethod = page.locator('[data-test="payment-method"]');
    this.finish = page.locator('[data-test="finish"]');
    this.confirm = page.getByRole('button', { name: /confirm/i });
    this.success = page.getByText(/payment was successful|thanks for your order|order is confirmed/i);
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
  }

  async proceedAfterSignInStep() {
    await this.proceedSignIn.click();
  }

  /**
   * Billing step requires house number before Proceed is enabled.
   */
  async fillBillingAddress(address = {}) {
    const house = address.house_number || '42';
    if (await this.country.count()) {
      await this.country.selectOption({ value: 'US' }).catch(async () => {
        await this.country.selectOption({ label: /United States/i });
      });
    }
    if (await this.postalCode.count()) {
      await this.postalCode.fill(address.postal_code || '12345');
    }
    await this.houseNumber.fill(house);
    await this.houseNumber.blur();
    await this.page.waitForTimeout(500);
    if (await this.street.isEditable().catch(() => false)) {
      await this.street.fill(address.street || 'Zoey Shore');
    }
    if (await this.city.isEditable().catch(() => false)) {
      await this.city.fill(address.city || 'Hesselbury');
    }
    if (await this.state.isEditable().catch(() => false)) {
      await this.state.fill(address.state || 'Florida');
    }
    await expect(this.proceedBilling).toBeEnabled({ timeout: 15_000 });
  }

  async proceedBillingStep() {
    await this.proceedBilling.click();
  }

  async chooseCashOnDelivery() {
    await this.paymentMethod.selectOption({ label: 'Cash on Delivery' });
  }

  /**
   * Toolshop quirk: Confirm must be pressed twice before invoice is generated.
   * 1st click → "Payment was successful"
   * 2nd click → "Thanks for your order! Your invoice number is …"
   */
  async confirmTwice() {
    const finish = this.page.locator('[data-test="finish"]');
    await finish.scrollIntoViewIfNeeded();
    await finish.click();
    await expect(this.page.getByText(/payment was successful/i)).toBeVisible({ timeout: 15_000 });

    const thanks = this.page.getByText(/Thanks for your order! Your invoice number is/i);
    // Assessment: Confirm again until invoice number is shown (typically the 2nd click)
    for (let attempt = 0; attempt < 4; attempt += 1) {
      if (await thanks.isVisible().catch(() => false)) break;
      await this.page.waitForTimeout(1200);
      if (await finish.isVisible().catch(() => false)) {
        await finish.click({ timeout: 5_000 }).catch(() => {});
      }
    }
    await expect(thanks).toBeVisible({ timeout: 10_000 });
  }
}

module.exports = { CheckoutPage };
