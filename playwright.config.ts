import { defineConfig, devices } from '@playwright/test';
// Kiểm thử trên trình duyệt thật với bản build có Supabase giả (mọi yêu cầu tới mock.supabase.test được giả lập trong test).
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: 'http://localhost:4174', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], ...(process.env.PW_CHROME ? { launchOptions: { executablePath: process.env.PW_CHROME } } : {}) } },
    { name: 'mobile', use: { ...devices['Pixel 7'], ...(process.env.PW_CHROME ? { launchOptions: { executablePath: process.env.PW_CHROME } } : {}) } },
  ],
  webServer: {
    command: 'npx vite build --outDir dist-e2e --mode e2e && npx vite preview --outDir dist-e2e --port 4174 --strictPort',
    url: 'http://localhost:4174',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
