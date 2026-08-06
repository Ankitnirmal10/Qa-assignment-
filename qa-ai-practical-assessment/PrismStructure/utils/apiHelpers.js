const { AuthApi } = require('../api/AuthApi');
const { buildUser } = require('./testData');

/**
 * Register + login via API for faster UI setup.
 * @param {import('@playwright/test').APIRequestContext} request
 */
async function createAuthenticatedUser(request) {
  const user = buildUser();
  const auth = new AuthApi(request);
  const reg = await auth.register(user);
  if (reg.status() !== 201) {
    throw new Error(`Register failed: ${reg.status()} ${await reg.text()}`);
  }
  const { response, token } = await auth.loginAndGetToken(user.email, user.password);
  if (response.status() !== 200 || !token) {
    throw new Error(`Login failed: ${response.status()} ${await response.text()}`);
  }
  return { user, token };
}

module.exports = { createAuthenticatedUser };
