// Real NVDA (Windows only). withGuidepup forces a headed browser and one test at a time.
import { defineConfig, devices } from "@playwright/test";
import guidepup from "@guidepup/playwright";

const { withGuidepup } = guidepup;

// Playwright's default disabled features plus Translate, so no "Translate this page?" bubble takes the focus.
const DISABLED = [
  "AvoidUnnecessaryBeforeUnloadCheckSync", "DestroyProfileOnBrowserClose", "HttpsUpgrades", "HttpsFirstBalancedModeAutoEnable",
  "LensOverlay", "MediaRouter", "PaintHolding", "ThirdPartyStoragePartitioning", "AvoidCorsURLLoaderRestartOnRedirect",
  "TcpPortRandomizationWin", "OptimizationHints", "NetworkTimeServiceQuerying", "AimEnabled", "PreconnectToSearch",
  "Translate", "TranslateUI", "TranslateOpenSettings",
];

export default defineConfig(
  withGuidepup({
    testDir: "./tests-nvda",
    timeout: 10 * 60 * 1000,
    retries: 0,
    reporter: [["list"], ["json", { outputFile: "results/nvda-playwright.json" }]],
    use: {
      baseURL: "http://localhost:4321",
      launchOptions: { args: [`--disable-features=${DISABLED.join(",")}`, "--disable-translate"] },
    },
    projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
    webServer: { command: "npm run preview -- --port 4321", cwd: "../..", url: "http://localhost:4321", reuseExistingServer: !process.env.CI, timeout: 120_000 },
  }),
);
