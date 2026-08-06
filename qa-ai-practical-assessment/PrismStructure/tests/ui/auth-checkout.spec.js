const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/HomePage');
const { LoginPage } = require('../../pages/LoginPage');
const { RegisterPage } = require('../../pages/RegisterPage');
const { ProductPage } = require('../../pages/ProductPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { AccountInvoicesPage } = require('../../pages/AccountInvoicesPage');
const { ProductsApi } = require('../../api/ProductsApi');
const { buildUser } = require('../../utils/testData');
const { createAuthenticatedUser } = require('../../utils/apiHelpers');

test.describe('UI — Auth & Checkout', () => {
  test('TC-UI-01 @Smoke valid registration login and profile', async ({ page }) => {
    const user = buildUser();
    const register = new RegisterPage(page);
    const login = new LoginPage(page);
    const home = new HomePage(page);

    await register.goto();
    await register.register(user);
    await expect(page).toHaveURL(/\/auth\/login/i, { timeout: 30_000 });

    await login.login(user.email, user.password);
    await expect(home.navMenu).toBeVisible({ timeout: 20_000 });
    await home.navMenu.click();
    await expect(page.getByText(user.first_name, { exact: false }).first()).toBeVisible();
  });

  test('TC-UI-02 @Regression login with invalid password shows error', async ({ page, request }) => {
    const { user } = await createAuthenticatedUser(request);
    const login = new LoginPage(page);

    await login.goto();
    await login.login(user.email, 'WrongPass#999!');
    await expect(login.error).toBeVisible({ timeout: 15_000 });
    await expect(login.error).toContainText(/invalid|incorrect|unauthorized|failed/i);
  });

  test('TC-UI-03 @Smoke browse product add to cart and verify', async ({ page, request }) => {
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const { products } = await new ProductsApi(request).getInStockProducts(1);

    await home.openProductById(products[0].id);
    const name = (await product.productName.textContent())?.trim() || products[0].name;
    await product.addProductToCart();
    await home.openCart();
    await expect(cart.productTitles.first()).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(name, { exact: false }).first()).toBeVisible();
  });

  test('TC-UI-04 @Regression add multiple products and update quantity', async ({ page, request }) => {
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const { products } = await new ProductsApi(request).getInStockProducts(2);
    expect(products.length).toBeGreaterThanOrEqual(2);

    await home.openProductById(products[0].id);
    await product.addProductToCart();
    await home.openProductById(products[1].id);
    await product.addProductToCart();

    await home.openCart();
    await expect(cart.productTitles.first()).toBeVisible();
    expect(await cart.lineCount()).toBeGreaterThanOrEqual(1);

    const qtyInput = cart.cartQuantity.first();
    if (await qtyInput.count()) {
      await qtyInput.fill('2');
      await qtyInput.blur();
      await expect(qtyInput).toHaveValue(/2/);
    }
  });

  test('TC-UI-05 @Smoke COD checkout double Confirm and My Invoices', async ({ page, request }) => {
    test.setTimeout(120_000);
    const { user } = await createAuthenticatedUser(request);
    const { products } = await new ProductsApi(request).getInStockProducts(1);
    const login = new LoginPage(page);
    const home = new HomePage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const invoices = new AccountInvoicesPage(page);

    await login.goto();
    await login.login(user.email, user.password);
    await expect(home.navMenu).toBeVisible({ timeout: 20_000 });

    await home.openProductById(products[0].id);
    await product.addProductToCart();
    await page.waitForTimeout(1000);
    await home.openCart();
    await cart.proceed();

    if (await checkout.proceedSignIn.isVisible().catch(() => false)) {
      await checkout.proceedAfterSignInStep();
    }
    await checkout.fillBillingAddress(user.address);
    await checkout.proceedBillingStep();
    await checkout.chooseCashOnDelivery();
    await checkout.confirmTwice();

    await expect(page.getByText(/INV-/i)).toBeVisible();
    await invoices.goto();
    await page.reload();
    await invoices.expectAtLeastOneInvoice();
  });

  test('TC-UI-06 @Regression empty cart cannot complete checkout', async ({ page, request }) => {
    const { user } = await createAuthenticatedUser(request);
    const login = new LoginPage(page);
    const cart = new CartPage(page);

    await login.goto();
    await login.login(user.email, user.password);

    await cart.goto();
    const proceedVisible = await cart.proceedToCheckout.isVisible().catch(() => false);
    if (proceedVisible) {
      await cart.proceedToCheckout.click();
      await expect(page.getByText(/payment was successful/i)).toHaveCount(0);
    } else {
      expect(await cart.lineCount()).toBe(0);
    }
  });
});
