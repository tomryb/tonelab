import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/gear",
  "/my-gear",
  "/pedalboards",
  "/tone-recipes",
  "/presets",
  "/power",
  "/community",
  "/settings",
];

for (const theme of ["dark", "light"] as const) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const route of routes) {
      test(`${route} has no WCAG A/AA violations`, async ({ page }) => {
        await page.addInitScript((themeName) => {
          localStorage.setItem("tonelab-theme", themeName);
          if (document.documentElement) {
            document.documentElement.dataset.theme = themeName;
          }
        }, theme);
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();

        expect(results.violations).toEqual([]);
      });
    }
  });
}
