const { API_BASE_URL } = require('../utils/env');

class ProductsApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.base = API_BASE_URL;
  }

  async list(page = 1) {
    return this.request.get(`${this.base}/products`, { params: { page } });
  }

  async getInStockProducts(count = 2) {
    const response = await this.list(1);
    const body = await response.json();
    const items = (body.data || []).filter((p) => p.in_stock);
    return { response, products: items.slice(0, count) };
  }
}

module.exports = { ProductsApi };
