# Stage 1: Build estático de Astro + índice de búsqueda Pagefind
FROM node:24-bookworm-slim AS builder

WORKDIR /app

# Variables públicas opcionales en tiempo de build (Astro las incrusta en el HTML estático)
ARG PUBLIC_ADS_MODE=live
ARG PUBLIC_ADSENSE_CLIENT=ca-pub-1564620315765437
ARG PUBLIC_AD_SLOT_LEADERBOARD=""
ARG PUBLIC_AD_SLOT_IN_ARTICLE=""
ARG PUBLIC_AD_SLOT_END_ARTICLE=""
ARG PUBLIC_AD_SLOT_SIDEBAR=""
ARG PUBLIC_AD_SLOT_IN_FEED=""

ENV PUBLIC_ADS_MODE=${PUBLIC_ADS_MODE} \
    PUBLIC_ADSENSE_CLIENT=${PUBLIC_ADSENSE_CLIENT} \
    PUBLIC_AD_SLOT_LEADERBOARD=${PUBLIC_AD_SLOT_LEADERBOARD} \
    PUBLIC_AD_SLOT_IN_ARTICLE=${PUBLIC_AD_SLOT_IN_ARTICLE} \
    PUBLIC_AD_SLOT_END_ARTICLE=${PUBLIC_AD_SLOT_END_ARTICLE} \
    PUBLIC_AD_SLOT_SIDEBAR=${PUBLIC_AD_SLOT_SIDEBAR} \
    PUBLIC_AD_SLOT_IN_FEED=${PUBLIC_AD_SLOT_IN_FEED} \
    ASTRO_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Servidor estático ultrarrápido con Nginx Alpine
FROM nginx:1.27-alpine AS runtime

COPY deploy/nginx-container.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
