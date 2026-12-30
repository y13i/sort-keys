# CLAUDE.md

## Development environment

Use [devbox](https://www.jetify.com/devbox) to set up the environment (`devbox shell`). It provides Node.js.

## Structure

pnpm workspace with two packages, released together under one version:

- `packages/sort-keys`: the library. Keep it free of runtime dependencies.
- `packages/sort-keys-cli`: the CLI. CLI-only dependencies belong here.
