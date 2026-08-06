const { API_BASE_URL } = require('../utils/env');

class AuthApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.base = API_BASE_URL;
  }

  async register(user) {
    return this.request.post(`${this.base}/users/register`, { data: user });
  }

  async login(email, password) {
    return this.request.post(`${this.base}/users/login`, {
      data: { email, password },
    });
  }

  async loginAndGetToken(email, password) {
    const response = await this.login(email, password);
    const body = await response.json();
    return { response, token: body.access_token, body };
  }
}

module.exports = { AuthApi };
