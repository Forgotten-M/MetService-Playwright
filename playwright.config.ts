import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,
  workers: 1,

  // In CI, retry failed tests to reduce flakiness from external network latency.
  retries: process.env.CI ? 2 : 0,

  // In CI, allow more time per test because the site may respond slower from cloud runners.
  timeout: process.env.CI ? 60_000 : 30_000,

  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'https://www.metservice.com',

    locale: 'en-NZ',
    timezoneId: 'Pacific/Auckland',

    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //   },
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //   },
    // },
  ],
});
