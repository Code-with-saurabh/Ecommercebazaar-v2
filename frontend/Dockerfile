# Frontend — production image: build with Vite, serve static files with nginx.
# Build:  docker build -t bazaar-frontend .
# Run:    docker run --rm -p 8080:80 bazaar-frontend
# Pass the API origin at build time when the API is on another host:
#   docker build --build-arg VITE_API_URL=https://api.example.com -t bazaar-frontend .

FROM node:22-alpine AS build
WORKDIR /app

# Warm the dependency layer before copying sources.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG VITE_API_URL=
ARG VITE_SITE_URL=
ENV VITE_API_URL=$VITE_API_URL \
    VITE_SITE_URL=$VITE_SITE_URL \
    NODE_ENV=production
RUN npm run build

FROM nginx:1.27-alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
# SPA fallback + long-cache for hashed assets (see also Dockerfile.prod notes)
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
