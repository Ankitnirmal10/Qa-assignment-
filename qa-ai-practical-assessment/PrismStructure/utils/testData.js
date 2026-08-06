/**
 * Unique Toolshop user + invoice payload builders (no secrets committed).
 */
function uniqueSuffix() {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

function buildUser(overrides = {}) {
  const suffix = uniqueSuffix();
  return {
    first_name: 'Qa',
    last_name: 'Auto',
    email: `qa.auto.${suffix}@example.com`,
    // Must avoid common breached passwords (HIBP check on API)
    password: `Toolshop#Qa${suffix.slice(-6)}!`,
    dob: '1990-05-15',
    phone: '5551234567',
    address: {
      street: 'Zoey Shore',
      house_number: '42',
      city: 'Hesselbury',
      state: 'Florida',
      country: 'US',
      postal_code: '12345',
    },
    ...overrides,
  };
}

function buildInvoicePayload(cartId, overrides = {}) {
  return {
    billing_street: 'Zoey Shore',
    billing_city: 'Hesselbury',
    billing_state: 'Florida',
    billing_country: 'TG',
    billing_postal_code: '1234AA',
    payment_method: 'cash-on-delivery',
    cart_id: cartId,
    payment_details: {},
    ...overrides,
  };
}

module.exports = { buildUser, buildInvoicePayload, uniqueSuffix };
