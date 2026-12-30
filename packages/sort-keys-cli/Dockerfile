FROM node:26.15.1-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

# renovate: datasource=npm depName=corepack
ARG COREPACK_VERSION=0.37.0
RUN npm install --global corepack@${COREPACK_VERSION} && corepack enable

COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --prod --frozen-lockfile
COPY bin/index.js ./

ENTRYPOINT ["node", "index.js"]
