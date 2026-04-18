import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  timeout: 200000,

  expect: {
    timeout: 100000,
  },

  use: {
    headless: false,

    actionTimeout: 150000,
    navigationTimeout: 300000,

    // ✅ ONLY THIS WORKS
    launchOptions: {
        slowMo: 2000 // 🔥 now it will slow down
    },
  },

  fullyParallel: false,

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
