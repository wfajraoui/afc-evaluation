import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:43825';
export default defineConfig({
  testDir: 'tests',
  outputDir: 'tests/.artifacts',
  workers: 1,
  timeout: 60000,
  webServer: {
    command: 'node packages/backend/serve-test.cjs',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180000,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
  },
  use: {
    actionTimeout: 7000,
    baseURL,
    locale: 'fr-FR',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
    { name: 'desktop', use: { viewport: { width: 1366, height: 840 } } },
    { name: 'phone', use: { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
  ],
});
