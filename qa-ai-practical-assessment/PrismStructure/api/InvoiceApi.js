const { API_BASE_URL } = require('../utils/env');
const { buildInvoicePayload } = require('../utils/testData');

class InvoiceApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.base = API_BASE_URL;
  }

  authHeaders(token) {
    return { Authorization: `Bearer ${token}` };
  }

  async create(cartId, token, overrides = {}) {
    return this.request.post(`${this.base}/invoices`, {
      data: buildInvoicePayload(cartId, overrides),
      headers: this.authHeaders(token),
    });
  }

  async getById(invoiceId, token) {
    return this.request.get(`${this.base}/invoices/${invoiceId}`, {
      headers: this.authHeaders(token),
    });
  }

  async list(token) {
    return this.request.get(`${this.base}/invoices`, {
      headers: this.authHeaders(token),
    });
  }
}

module.exports = { InvoiceApi };
