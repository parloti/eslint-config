import { defineConfig } from "eslint/config";

import { config } from "#root";

/** CodePerfect ESLint configuration. */
const codePerfect = await config({
  plugins: {
    boundaries: false,
    playwright: false,
    "rxjs-x": false,
    "vitest-e2e": true,
  },
});

/** Combined ESLint configuration for the solution. */
const eslintConfig = defineConfig(codePerfect);

export default eslintConfig;
