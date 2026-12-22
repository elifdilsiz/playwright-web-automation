import { defineConfig } from '@playwright/test';
import { environment } from './config/environment';

export default defineConfig({
  testDir: './tests',
  timeout: environment.timeout,
  workers: environment.workers,
  retries: environment.isCI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: environment.baseURL,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
