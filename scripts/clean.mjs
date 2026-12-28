import { rm } from "node:fs/promises";

const generatedPaths = [
  "coverage",
  "test-results",
  "playwright-report",
  "blob-report",
  "apps/web/.next",
  "apps/web/storybook-static",
  "apps/web/coverage",
  "apps/web/test-results",
  "apps/api/coverage",
  "apps/api/dist",
  "packages/shared/dist",
  "node_modules/.cache",
  "node_modules/.vite",
  "node_modules/.vite-temp",
  "apps/web/tsconfig.tsbuildinfo",
  "packages/shared/tsconfig.tsbuildinfo",
];

for (const path of generatedPaths) {
  await rm(new URL(`../${path}`, import.meta.url), {
    recursive: true,
    force: true,
  });
  console.log(`Cleaned: ${path}`);
}
