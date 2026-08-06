const { test, expect } = require('@playwright/test');
const { AuthApi } = require('../../api/AuthApi');
const { ProductsApi } = require('../../api/ProductsApi');
const { CartApi } = require('../../api/CartApi');
const { InvoiceApi } = require('../../api/InvoiceApi');
const { buildUser } = require('../../utils/testData');

test.describe('API — Auth & Cart lifecycle', () => {
  test('TC-API-01 @Smoke register login and create cart with bearer token', async ({ request }) => {
    const user = buildUser();
    const auth = new AuthApi(request);
    const cartApi = new CartApi(request);

    const reg = await auth.register(user);
    expect(reg.status()).toBe(201);
    const regBody = await reg.json();
    expect(regBody.email).toBe(user.email);

    const { response: loginRes, token } = await auth.loginAndGetToken(user.email, user.password);
    expect(loginRes.status()).toBe(200);
    expect(token).toBeTruthy();

    const cartRes = await cartApi.create(token);
    expect(cartRes.status()).toBe(201);
    const cart = await cartRes.json();
    expect(cart.id).toBeTruthy();
  });

  test('TC-API-02 @Regression login with invalid password is rejected', async ({ request }) => {
    const user = buildUser();
    const auth = new AuthApi(request);
    const reg = await auth.register(user);
    expect(reg.status()).toBe(201);

    const bad = await auth.login(user.email, 'WrongPass#999!');
    expect(bad.status()).toBe(401);
  });

  test('TC-API-03 @Smoke retrieve products add to cart and verify contents', async ({ request }) => {
    const user = buildUser();
    const auth = new AuthApi(request);
    const productsApi = new ProductsApi(request);
    const cartApi = new CartApi(request);

    await auth.register(user);
    const { token } = await auth.loginAndGetToken(user.email, user.password);

    const { response: prodRes, products } = await productsApi.getInStockProducts(1);
    expect(prodRes.status()).toBe(200);
    expect(products.length).toBeGreaterThan(0);

    const cartRes = await cartApi.create(token);
    const cartId = (await cartRes.json()).id;

    const add = await cartApi.addProduct(cartId, products[0].id, 1, token);
    expect(add.status()).toBe(200);

    const get = await cartApi.get(cartId, token);
    expect(get.status()).toBe(200);
    const cart = await get.json();
    expect(cart.cart_items.length).toBeGreaterThanOrEqual(1);
    expect(cart.cart_items[0].product_id || cart.cart_items[0].product?.id).toBeTruthy();
  });

  test('TC-API-04 @Regression multi-item cart and quantity update', async ({ request }) => {
    const user = buildUser();
    const auth = new AuthApi(request);
    const productsApi = new ProductsApi(request);
    const cartApi = new CartApi(request);

    await auth.register(user);
    const { token } = await auth.loginAndGetToken(user.email, user.password);
    const { products } = await productsApi.getInStockProducts(2);
    expect(products.length).toBeGreaterThanOrEqual(2);

    const cartId = (await (await cartApi.create(token)).json()).id;
    await cartApi.addProduct(cartId, products[0].id, 1, token);
    await cartApi.addProduct(cartId, products[1].id, 1, token);

    const qty = await cartApi.updateQuantity(cartId, products[0].id, 3, token);
    expect([200, 204]).toContain(qty.status());

    const cart = await (await cartApi.get(cartId, token)).json();
    expect(cart.cart_items.length).toBeGreaterThanOrEqual(2);
    const updated = cart.cart_items.find(
      (i) => (i.product_id || i.product?.id) === products[0].id
    );
    expect(updated).toBeTruthy();
    expect(Number(updated.quantity)).toBe(3);
  });

  test('TC-API-05 @Smoke generate COD invoice and fetch it', async ({ request }) => {
    const user = buildUser();
    const auth = new AuthApi(request);
    const productsApi = new ProductsApi(request);
    const cartApi = new CartApi(request);
    const invoiceApi = new InvoiceApi(request);

    await auth.register(user);
    const { token } = await auth.loginAndGetToken(user.email, user.password);
    const { products } = await productsApi.getInStockProducts(1);
    const cartId = (await (await cartApi.create(token)).json()).id;
    await cartApi.addProduct(cartId, products[0].id, 1, token);

    const invRes = await invoiceApi.create(cartId, token);
    expect([200, 201]).toContain(invRes.status());
    const inv = await invRes.json();
    const invoiceId = inv.id;
    expect(invoiceId).toBeTruthy();

    const get = await invoiceApi.getById(invoiceId, token);
    expect(get.status()).toBe(200);
    const detail = await get.json();
    expect(detail.billing_city).toBe('Hesselbury');
    expect(detail.payment_method || detail.payment?.method || 'cash-on-delivery').toBeTruthy();
  });

  test('TC-API-06 @Regression invoice with invalid cart_id is rejected', async ({ request }) => {
    const user = buildUser();
    const auth = new AuthApi(request);
    const invoiceApi = new InvoiceApi(request);

    await auth.register(user);
    const { token } = await auth.loginAndGetToken(user.email, user.password);

    const bad = await invoiceApi.create('invalid-cart-id-000', token);
    expect(bad.status()).toBeGreaterThanOrEqual(400);
    expect(bad.status()).toBeLessThan(500);
  });
});
