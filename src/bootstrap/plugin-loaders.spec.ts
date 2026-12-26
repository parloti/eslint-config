import { describe, expect, it } from "vitest";

import { moduleTaxonomy } from "../domain";
import { pluginLoaders } from "./plugin-loaders";

/** Documented plugin names derived from the taxonomy source. */
const documentedPluginNames = moduleTaxonomy
  .map((entry) => entry.pluginName)
  .toSorted((left, right) => left.localeCompare(right));

describe("pluginLoaders", () => {
  it("covers every documented module in the taxonomy", () => {
    // Arrange
    const expectedPluginNames = documentedPluginNames;

    // Act
    const actualPluginNames = Object.keys(pluginLoaders).toSorted(
      (left, right) => left.localeCompare(right),
    );

    // Assert
    expect(actualPluginNames).toStrictEqual(expectedPluginNames);
  });

  it("uses the documented load mode for every module", () => {
    // Arrange
    const expectedModes = {
      "angular-eslint": "optional",
      boundaries: "optional",
      codeperfect: "required",
      comments: "optional",
      eslint: "required",
      "import-x": "optional",
      jsdoc: "optional",
      json: "required",
      markdown: "required",
      "package-json": "optional",
      perfectionist: "optional",
      playwright: "optional",
      prettier: "optional",
      resolver: "optional",
      "rxjs-x": "optional",
      stylistic: "optional",
      typescript: "required",
      unicorn: "optional",
      vitest: "optional",
      "vitest-e2e": "optional",
    };

    // Act
    const actualModes = Object.fromEntries(
      Object.entries(pluginLoaders).map(([plugin, { mode }]) => [plugin, mode]),
    );

    // Assert
    expect(actualModes).toStrictEqual(expectedModes);
  });

  it("creates a callable loader for every module", () => {
    // Arrange
    const entries = Object.entries(pluginLoaders);

    // Act
    const loaderFactories = entries.map(([, { loader }]) => loader({}));
    const boundariesConfigs = pluginLoaders.boundaries.loader({})();

    // Assert
    expect(
      loaderFactories.every((loader) => typeof loader === "function"),
    ).toBe(true);
    expect(Array.isArray(boundariesConfigs)).toBe(true);
  });
});
