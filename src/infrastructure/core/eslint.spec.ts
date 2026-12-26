import js from "@eslint/js";
import { describe, expect, it } from "vitest";

import { eslint } from "./eslint";

describe("eslint config", () => {
  it("returns custom configs", () => {
    // Arrange
    const expectedFileGlobs = ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"];
    const expectedIgnores = [
      "**/.angular/",
      "**/.stryker-tmp/",
      "**/coverage/",
      "**/dist/",
      "**/logs/",
      "**/playwright-reports/",
      "**/reports/",
      "**/temp/",
      "**/test-results/",
      "**/tmp/",
      "apps/*/docs/api/",
      "docs/api/",
      "packages/*/docs/api/",
    ];

    // Act
    const actual = eslint();
    const [linterOptionsConfig, , customConfig, ignoresConfig] = actual;

    // Assert
    expect(actual).toHaveLength(4);
    expect(linterOptionsConfig).toStrictEqual({
      linterOptions: {
        reportUnusedDisableDirectives: "error",
        reportUnusedInlineConfigs: "error",
      },
      name: "linter-options",
    });
    expect(customConfig).toStrictEqual({
      files: expectedFileGlobs,
      name: "custom-eslint",
      rules: { "max-lines": ["error", { max: 300 }] },
    });
    expect(ignoresConfig).toStrictEqual({
      ignores: expectedIgnores,
      name: "@eslint/js/custom-ignore-directory",
    });
  });

  it("scopes the recommended config to JavaScript and TypeScript files only", () => {
    // Act
    const recommended = eslint().find(
      (config) => config.rules === js.configs.recommended.rules,
    );

    // Assert
    expect(recommended?.files).toStrictEqual([
      "**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}",
    ]);
    expect(recommended?.rules).toBe(js.configs.recommended.rules);
  });
});
