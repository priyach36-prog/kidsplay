import { defineConfig, devices } from '@playwright/test';

const demoBase = process.env.KIDSPLAY_DEMO_SUBPATH === '1' ? '/kidsplay/' : '/';
const previewUrl = `http://127.0.0.1:4173${demoBase}`;

export default defineConfig({
  testDir: './e2e',
  testMatch: ['**/public-demo.spec.ts', '**/hindi-first-play.spec.ts', '**/web-install.spec.ts'],
  testIgnore: ['**/nav100-navigation.spec.ts', '**/hindi-first-play-dev.spec.ts'],
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'line',
  outputDir: 'node_modules/.cache/kidsplay-playwright/results',
  use: {
    baseURL: previewUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port 4173${demoBase === '/' ? '' : ' --base /kidsplay/'}`,
    url: previewUrl,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});
