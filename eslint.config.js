import { defineConfig } from "eslint/config";
import jest from "eslint-plugin-jest";
import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  // 1. ESLint v10 base recommended rules
  js.configs.recommended,
  // 2. Next.js recommended & Core Web Vitals rules
  ...nextVitals,
  // 3. Jest recommended rules (scoped strictly to test files)
  {
    files: [
      "**/*.{spec,test}.{js,jsx,ts,tsx}",
      "**/__tests__/**/*.{js,jsx,ts,tsx}",
      "jest.setup.js",
    ],
    ...jest.configs["flat/recommended"],
    rules: {
      ...jest.configs["flat/recommended"].rules,
      // Add any custom Jest overrides here
    },
  },
  // 4. Prettier rules (to disable ESLint rules that conflict with Prettier)
  prettier,
]);
