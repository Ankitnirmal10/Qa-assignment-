const { API_BASE_URL } = require('../utils/env');

class CartApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.base = API_BASE_URL;
  }

  authHeaders(token) {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async create(token) {
    return this.request.post(`${this.base}/carts`, {
      data: {},
      headers: this.authHeaders(token),
    });
  }

  async get(cartId, token) {
    return this.request.get(`${this.base}/carts/${cartId}`, {
      headers: this.authHeaders(token),
    });
  }

  async addProduct(cartId, productId, quantity = 1, token) {
    return this.request.post(`${this.base}/carts/${cartId}`, {
      data: { product_id: productId, quantity },
      headers: this.authHeaders(token),
    });
  }

  async updateQuantity(cartId, productId, quantity, token) {
    return this.request.put(`${this.base}/carts/${cartId}/product/quantity`, {
      data: { product_id: productId, quantity },
      headers: this.authHeaders(token),
    });
  }
}

module.exports = { CartApi };
