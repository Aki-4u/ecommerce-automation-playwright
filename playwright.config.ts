import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;
const uiBaseURL = process.env.UI_BASE_URL ?? 'https://www.saucedemo.com';
const apiBaseURL = process.env.API_BASE_URL ?? 'https://automationexercise.com';

export default defineConfig({
  fullyParallel: true,
  forbidOnly: isCI, // fail the build if test.only is left in
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'results.xml' }]],
  use: {
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', testDir: './tests/ui', use: { ...devices['Desktop Chrome'], baseURL: uiBaseURL } },
    { name: 'firefox', testDir: './tests/ui', use: { ...devices['Desktop Firefox'], baseURL: uiBaseURL } },
    { name: 'mobile', testDir: './tests/ui', use: { ...devices['Pixel 7'], baseURL: uiBaseURL } },
    { name: 'api', testDir: './tests/api', use: { baseURL: apiBaseURL } },
  ],
});
