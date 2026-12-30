# CLAUDE.md

## Development environment

Use [devbox](https://www.jetify.com/devbox) to set up the environment (`devbox shell`). It provides Node.js.

## Structure

- `src/index.ts`: the library. It must not import the CLI or any runtime dependency.
- `src/cli.ts`: the CLI, bundled with its dependencies into `dist/cli.js`. Keep those dependencies in `devDependencies` so that library users don't install them.
