import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3040';

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: 'yarn dev --hostname 127.0.0.1 --port 3040',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
