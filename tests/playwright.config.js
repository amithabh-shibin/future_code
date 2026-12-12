// Playwright configuration for the Future Code website tests.
// The website does NOT need any of this to run; it is only for checking quality.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  testMatch: /.*\.spec\.js/,
  timeout: 90_000,
  expect: { timeout: 8_000 },
  workers: 4,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'results.json' }]],
  use: { headless: true, trace: 'off', ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
  // Local static server so every test can run against both file:// and http://
  webServer: { command: 'node static-server.js', port: 4173, reuseExistingServer: true, timeout: 20_000 },
  // Chromium is used here. Add firefox / webkit projects below if those browsers are installed:
  //   npx playwright install firefox webkit
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
