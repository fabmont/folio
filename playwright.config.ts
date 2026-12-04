import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3040';

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  webServer: {
    command: 'yarn build && yarn start --hostname 127.0.0.1 --port 3040',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
