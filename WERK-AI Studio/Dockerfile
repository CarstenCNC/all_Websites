FROM node:24-bookworm-slim AS build
WORKDIR /app
ARG SITE_ORIGIN=""
ARG SITE_INDEXABLE=false
COPY . .
COPY --from=group /STEP2_GROUP_REGISTRY.json /STEP2_GROUP_REGISTRY.json
COPY --from=group /scripts/group-ui.cjs /scripts/group-ui.css /scripts/product-schema.cjs /scripts/
COPY --from=group /scripts/keep-words.cjs /scripts/keep-words.cjs
COPY --from=group /scripts/terms.cjs /scripts/
COPY --from=group /legal/terms/ /legal/terms/
RUN npm run build

FROM node:24-bookworm-slim AS runtime
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4173
WORKDIR /app
RUN install -d -o node -g node -m 0700 /var/lib/werk-ai/contact
COPY --from=build /app/dist ./dist
COPY server.mjs ./server.mjs
USER node
EXPOSE 4173
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD ["node", "-e", "fetch('http://127.0.0.1:4173/healthz',{signal:AbortSignal.timeout(2500)}).then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
CMD ["node", "server.mjs"]
