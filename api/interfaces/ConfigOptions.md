[**@codeperfect/eslint-config**](../README.md)

***

[@codeperfect/eslint-config](../README.md) / ConfigOptions

# Interface: ConfigOptions

Defined in: [bootstrap/config.ts:12](https://github.com/parloti/eslint-config/blob/1bae6f42683d5766c6d08d19674d6683b2a0e4a3/src/bootstrap/config.ts#L12)

Configuration options accepted by the public config factory.

## Properties

### plugins?

> `optional` **plugins?**: `Partial`\<`Record`\<`DefaultDisabledPluginName`, `true`\> & `Record`\<`DefaultEnabledPluginName`, `false`\>\>

Defined in: [bootstrap/config.ts:14](https://github.com/parloti/eslint-config/blob/1bae6f42683d5766c6d08d19674d6683b2a0e4a3/src/bootstrap/config.ts#L14)

Explicit plugin state overrides keyed by public plugin name.

***

### scopedPlugins?

> `optional` **scopedPlugins?**: readonly `ScopedPluginConfig`[]

Defined in: [bootstrap/config.ts:17](https://github.com/parloti/eslint-config/blob/1bae6f42683d5766c6d08d19674d6683b2a0e4a3/src/bootstrap/config.ts#L17)

Package-scoped plugin profiles for monorepo configuration.
