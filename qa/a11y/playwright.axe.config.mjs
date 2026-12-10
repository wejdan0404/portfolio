import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests-axe",
  workers: 4,
  retries: 0,
  reporter: [["list"], ["json", { outputFile: "results/axe.json" }]],
  use: { baseURL: "http://localhost:4321", contextOptions: { reducedMotion: "reduce" } },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "npm run preview -- --port 4321", cwd: "../..", url: "http://localhost:4321", reuseExistingServer: !process.env.CI, timeout: 120_000 },
});
