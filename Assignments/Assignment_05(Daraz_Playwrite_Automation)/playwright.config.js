// Playwright configuration
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,                 // max time for one test
  expect: { timeout: 10000 },     // max time for one assertion
  retries: 1,                     // Daraz can be slow, so a failed test is tried once more
  workers: 1,                     // run one test at a time
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.daraz.pk',
    headless: false,              // browser window is visible while the tests run
    viewport: { width: 1366, height: 768 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
