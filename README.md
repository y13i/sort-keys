# sort-keys

Sort the keys of an object, as a JavaScript library or from the command line.

| Package                                         | Description                                                                                                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@y13i/sort-keys`](packages/sort-keys)         | ES module library. No dependencies.                                                                                                                     |
| [`@y13i/sort-keys-cli`](packages/sort-keys-cli) | CLI that sorts YAML/JSON keys via STDIN. Also available as [a container image](https://github.com/users/y13i/packages/container/package/sort-keys-cli). |

## Development

```sh
devbox shell
pnpm run build
pnpm test
pnpm run lint
pnpm run typecheck
```

The CLI imports the built library, so run `pnpm run build` before running it locally.

## Release

Both packages share one version. Bump `version` in both `package.json` files, then publish a GitHub release tagged `v<version>`.
