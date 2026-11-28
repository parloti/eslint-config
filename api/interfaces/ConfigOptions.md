[**@codeperfect/eslint-config**](../README.md)

***

[@codeperfect/eslint-config](../README.md) / ConfigOptions

# Interface: ConfigOptions

Defined in: [config.ts:15](https://github.com/parloti/eslint-config/blob/801b0bf1d7f38f6aa4c099a9337844acd6b05b6f/src/bootstrap/config.ts#L15)

Configuration options accepted by the public config factory.

## Properties

### plugins?

> `optional` **plugins?**: `Partial`\<`Record`\<`DefaultDisabledPluginName`, `true`\> & `Record`\<`DefaultEnabledPluginName`, `false`\>\>

Defined in: [config.ts:17](https://github.com/parloti/eslint-config/blob/801b0bf1d7f38f6aa4c099a9337844acd6b05b6f/src/bootstrap/config.ts#L17)

Explicit plugin state overrides keyed by public plugin name.

***

### scopedPlugins?

> `optional` **scopedPlugins?**: readonly `ScopedPluginConfig`[]

Defined in: [config.ts:20](https://github.com/parloti/eslint-config/blob/801b0bf1d7f38f6aa4c099a9337844acd6b05b6f/src/bootstrap/config.ts#L20)

Package-scoped plugin profiles for monorepo configuration.
