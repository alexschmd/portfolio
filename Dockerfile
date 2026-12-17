FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

COPY astro.config.mjs tsconfig.json ./
COPY public ./public
COPY src ./src
RUN npm run build

FROM node:22-alpine AS runtime

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4321

WORKDIR /app

RUN addgroup -S -g 1001 astro \
    && adduser -S -u 1001 -G astro astro

# The server bundle needs no node_modules (vite.ssr.noExternal).
COPY --chown=astro:astro package.json server.mjs ./
COPY --from=build --chown=astro:astro /app/dist ./dist

USER astro

EXPOSE 4321

# Coolify polls at this interval during a deploy, so keep it short. wget is
# cheap enough to run this often.
HEALTHCHECK --interval=2s --timeout=2s --start-period=5s --start-interval=1s --retries=3 \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:4321/robots.txt"]

CMD ["node", "./server.mjs"]
