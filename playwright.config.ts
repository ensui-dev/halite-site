import { defineConfig } from "@playwright/test";

const PORT = 14000;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    // Locally, the system's Chromium (CHROMIUM_PATH); CI installs Playwright's own.
    ...(process.env.CHROMIUM_PATH ? { launchOptions: { executablePath: process.env.CHROMIUM_PATH } } : {}),
  },
  // The built site (run `pnpm build` first), served with Cloudflare's rules and out/_headers.
  webServer: { command: "node e2e/serve.ts", port: PORT, env: { PORT: String(PORT) }, timeout: 30_000 },
});
