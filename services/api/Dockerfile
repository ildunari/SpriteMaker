# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS base
ENV NODE_ENV=production
WORKDIR /app

# Install OS deps for sharp
RUN apt-get update && apt-get install -y --no-install-recommends libvips && rm -rf /var/lib/apt/lists/*

FROM base AS build
ENV NODE_ENV=development
WORKDIR /repo
COPY . .
RUN corepack enable pnpm && pnpm --filter @sprite/api install --prefer-offline --frozen-lockfile=false
RUN pnpm --filter @sprite/api run build

FROM base AS runner
ENV PORT=8080
WORKDIR /app
# Copy only built API and its package files
COPY services/api/package.json services/api/package.json
COPY services/api/dist services/api/dist
# Runtime deps
RUN corepack enable pnpm && pnpm --filter @sprite/api install --prod --prefer-offline --frozen-lockfile=false
EXPOSE 8080
CMD ["node", "services/api/dist/main.js"]
