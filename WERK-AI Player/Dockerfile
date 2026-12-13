# syntax=docker/dockerfile:1
FROM node:24-alpine@sha256:116b800c3754b440ee0aa3ed2f20f5bf3d99a554bfd9adeea09ea8017f6e85f5 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
COPY --from=group /STEP2_GROUP_REGISTRY.json /STEP2_GROUP_REGISTRY.json
COPY --from=group /scripts/group-ui.cjs /scripts/group-ui.css /scripts/product-schema.cjs /scripts/
COPY --from=group /scripts/terms.cjs /scripts/
COPY --from=group /legal/terms/ /legal/terms/
ARG SITE_URL
ENV SITE_URL=${SITE_URL}
ENV NG_CLI_ANALYTICS=false
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03
COPY --chown=101:101 deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=101:101 /app/dist/werk-ai-player/browser/ /usr/share/nginx/player/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
