# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim AS deps
ENV NODE_ENV=production
WORKDIR /repo
COPY . .
RUN corepack enable pnpm && pnpm --filter @sprite/web install --prefer-offline --frozen-lockfile=false

FROM deps AS build
RUN pnpm --filter @sprite/web run build

FROM node:24-bookworm-slim AS runner
ENV NODE_ENV=production
ENV PORT=8080
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY --from=build /repo/apps/web/package.json ./package.json
COPY --from=build /repo/apps/web/.next ./.next
COPY --from=build /repo/apps/web/public ./public
RUN corepack enable pnpm && pnpm install --prod --prefer-offline --frozen-lockfile=false
EXPOSE 8080
CMD ["pnpm", "start", "-p", "8080"]
