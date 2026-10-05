import { defineConfig } from "@playwright/test";

const baseURL = process.env.BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: baseURL ?? "http://localhost:4321" },
  // Without BASE_URL, Playwright starts the local build and stops it afterwards.
  webServer: baseURL
    ? undefined
    : {
        command: "npm run start -- --port 4321",
        url: "http://localhost:4321/blog",
        reuseExistingServer: true,
      },
});
