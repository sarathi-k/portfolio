import { chromium } from "playwright";
import { mkdir } from "fs/promises";
await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });
// Wait for domcontentloaded so React hydrates, then immediately grab it
await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(800);
await page.screenshot({ path: "screenshots/00-loading-dino.png" });
console.log("✓ Dino loading screen captured");
await browser.close();
