// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * PrismStructure Playwright config — Toolshop UI + API
 * UI project runs before API to reduce demo-env invoice flakiness on COD Confirm×2.
 */
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1,
  timeout: 90_000,
  expect: { timeout: 15_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
  ],
  use: {
    baseURL: process.env.UI_BASE_URL || 'https://practicesoftwaretesting.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
    testIdAttribute: 'data-test',
  },
  projects: [
    {
      name: 'ui-chromium',
      testMatch: /ui\/.*\.spec\.js/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'api-chromium',
      testMatch: /api\/.*\.spec\.js/,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  outputDir: 'test-results',
});
