# Dockerfile
# Build multi-stage para Railway con output: 'standalone'.
# Imagen de ~100 MB, contra ~1 GB si se deja que Railway adivine con Nixpacks.
# Base: https://github.com/vercel/next.js/tree/canary/examples/with-docker
ARG NODE_VERSION=20-slim

# ──────────────────────────────────────────────────────────────
# Stage 1: dependencias
# ──────────────────────────────────────────────────────────────
FROM node:${NODE_VERSION} AS dependencies
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --no-audit --no-fund

# ──────────────────────────────────────────────────────────────
# Stage 2: build
# ──────────────────────────────────────────────────────────────
FROM node:${NODE_VERSION} AS builder
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

# TRAMPA 1
# Toda variable NEXT_PUBLIC_* tiene que declararse como ARG + ENV acá, porque
# se hornea en el bundle del browser durante `next build`. Si se carga solo
# como variable de runtime en Railway, en el browser llega undefined y el error
# no aparece hasta producción. En Railway van como Build Variables.
#
# Este template no necesita ninguna, pero el patrón queda listo:
# ARG NEXT_PUBLIC_ALGO
# ENV NEXT_PUBLIC_ALGO=$NEXT_PUBLIC_ALGO

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ──────────────────────────────────────────────────────────────
# Stage 3: runner
# ──────────────────────────────────────────────────────────────
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

# TRAMPA 2
# `output: standalone` NO copia public/ ni .next/static: asume que hay un CDN
# sirviéndolos. Sin CDN hay que copiarlos a mano, o el sitio levanta sin
# imágenes ni CSS. El build no falla, así que se descubre mirando la página.
COPY --from=builder --chown=node:node /app/public ./public
RUN mkdir .next && chown node:node .next
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

# Sin root: si alguien logra ejecutar algo, lo hace sin privilegios.
USER node

EXPOSE 3000
CMD ["node", "server.js"]
