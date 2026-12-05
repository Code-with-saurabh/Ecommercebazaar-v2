# Backend — production image for the Express + Mongoose API.
# Build:  docker build -t bazaar-backend .
# Run:    docker run --rm -p 5000:5000 --env-file .env bazaar-backend
# Required env: mongoURL, JWT_SECRET, CORS_ORIGIN (see .env.example).

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .
# Production deps only already installed; drop any leftover dev artifacts.
RUN npm prune --omit=dev

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    PORT=5000
# Non-root (matches the SkillPromax infra fix: never run as root).
RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /app .
USER app
EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:5000/api/health >/dev/null || exit 1
CMD ["node", "server.js"]
