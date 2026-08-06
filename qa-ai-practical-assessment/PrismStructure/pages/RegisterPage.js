class RegisterPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.dob = page.locator('[data-test="dob"]');
    this.street = page.locator('[data-test="street"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.phone = page.locator('[data-test="phone"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submit = page.locator('[data-test="register-submit"]');
  }

  async goto() {
    await this.page.goto('/auth/register');
  }

  /**
   * @param {ReturnType<typeof import('../utils/testData').buildUser>} user
   */
  async register(user) {
    await this.firstName.fill(user.first_name);
    await this.lastName.fill(user.last_name);

    // Angular date control often needs value set via JS for reliable validation
    await this.dob.evaluate((el, value) => {
      el.value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.dispatchEvent(new Event('blur', { bubbles: true }));
    }, user.dob);

    await this.postalCode.fill(user.address.postal_code);
    await this.houseNumber.fill(user.address.house_number || '42');
    await this.street.fill(user.address.street);
    await this.city.fill(user.address.city);

    const stateTag = await this.state.evaluate((el) => el.tagName.toLowerCase());
    if (stateTag === 'select') {
      await this.state.selectOption({ label: user.address.state }).catch(async () => {
        await this.state.selectOption({ value: user.address.state });
      });
    } else {
      await this.state.fill(user.address.state);
    }

    await this.country.selectOption({ value: 'US' }).catch(async () => {
      await this.country.selectOption({ label: /United States/i });
    });
    await this.phone.fill(user.phone);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.submit.click();
  }
}

module.exports = { RegisterPage };
