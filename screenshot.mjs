import { chromium } from "playwright";
import { mkdir } from "fs/promises";

const BASE = "http://localhost:3000";
const OUT = "screenshots";

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

console.log("Navigating to", BASE);
await page.goto(BASE, { waitUntil: "networkidle", timeout: 30000 });

// Wait for loading screen to disappear
try {
  await page.waitForFunction(
    () => !document.querySelector(".fixed.inset-0.z-\\[99999\\]"),
    { timeout: 8000 }
  );
} catch { /* loading screen may already be gone */ }

await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/01-hero.png`, fullPage: false });
console.log("✓ Hero screenshot");

// Scroll to About
await page.evaluate(() => document.querySelector("#about")?.scrollIntoView({ behavior: "instant" }));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/02-about.png`, fullPage: false });
console.log("✓ About screenshot");

// Scroll to Skills
await page.evaluate(() => document.querySelector("#skills")?.scrollIntoView({ behavior: "instant" }));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/03-skills.png`, fullPage: false });
console.log("✓ Skills screenshot");

// Scroll to Projects
await page.evaluate(() => document.querySelector("#projects")?.scrollIntoView({ behavior: "instant" }));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/04-projects.png`, fullPage: false });
console.log("✓ Projects screenshot");

// Scroll to Contact
await page.evaluate(() => document.querySelector("#contact")?.scrollIntoView({ behavior: "instant" }));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/05-contact.png`, fullPage: false });
console.log("✓ Contact screenshot");

// Full page
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/00-full-page.png`, fullPage: true });
console.log("✓ Full page screenshot");

await browser.close();
console.log("\nAll screenshots saved to ./screenshots/");
