import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:4174';
const chromeOnWindows = [process.env.ProgramFiles, process.env['ProgramFiles(x86)']].some(
  (directory) => directory && existsSync(`${directory}/Google/Chrome/Application/chrome.exe`),
);
const channel = process.env.PLAYWRIGHT_CHANNEL ?? (chromeOnWindows ? 'chrome' : undefined);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 3,
  timeout: 60_000,
  reporter: 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [{
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], channel },
  }],
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: 'npm run preview',
    url: baseURL,
    timeout: 30_000,
    reuseExistingServer: !process.env.CI,
  },
});
