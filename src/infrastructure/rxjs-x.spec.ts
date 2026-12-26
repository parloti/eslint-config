import type * as EslintPluginRxjsXModule from "eslint-plugin-rxjs-x";

import { describe, expect, it, vi } from "vitest";

import { rxjsX } from "./rxjs-x";

vi.mock(
  import("eslint-plugin-rxjs-x"),
  () =>
    ({
      default: { configs: { strict: {} } },
    }) as unknown as typeof EslintPluginRxjsXModule,
);

describe("rxjs-x config", () => {
  it("returns custom configs", async () => {
    // Act
    const configs = await rxjsX();

    // Assert
    expect(configs).toStrictEqual([
      { files: ["**/*.ts"] },
      {
        name: "rxjs-x/custom",
        rules: {
          "rxjs-x/no-ignored-default-value": "off",
          "rxjs-x/no-subclass": "off",
          "rxjs-x/no-unbound-methods": "off",
        },
      },
      {
        files: ["**/*.spec.ts", "**/*.e2e.ts"],
        name: "rxjs-x/custom-spec",
        rules: { "rxjs-x/no-ignored-error": "off" },
      },
    ]);
  });
});
