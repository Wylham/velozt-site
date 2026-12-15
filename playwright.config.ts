import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3399";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL, locale: "pt-BR" },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3399",
    url: baseURL,
  },
});
