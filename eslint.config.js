import shared from "@halite/config/eslint";

export default [
  { ignores: ["node_modules/", ".next/", "out/", "next-env.d.ts", "playwright-report/", "test-results/"] },
  ...shared,
  // Node scripts and test tooling.
  {
    files: ["e2e/**/*.ts", "scripts/**/*.ts", "scripts/**/*.mjs", "playwright.config.ts", "next.config.ts"],
    languageOptions: { globals: { process: "readonly", console: "readonly", URL: "readonly" } },
  },
];
