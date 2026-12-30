# Build from the repository root:
# docker build --file packages/sort-keys-cli/Dockerfile .

# The output is plain JavaScript, so build once on the native platform instead of under emulation.
FROM --platform=$BUILDPLATFORM node:26.15.1-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e AS build

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# renovate: datasource=npm depName=corepack
ARG COREPACK_VERSION=0.37.0
RUN npm install --global corepack@${COREPACK_VERSION} && corepack enable

WORKDIR /workspace
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages ./packages
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
	pnpm install --frozen-lockfile --filter "@y13i/sort-keys-cli..." \
	&& pnpm --filter @y13i/sort-keys run build \
	&& pnpm --filter @y13i/sort-keys-cli deploy --prod /app

FROM node:26.15.1-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e

COPY --from=build /app /app

ENTRYPOINT ["node", "/app/bin/index.js"]
