# ---- Base : Node + dépendances du projet ----
FROM node:20-bookworm-slim AS base
WORKDIR /slides
COPY package*.json ./
RUN npm install --legacy-peer-deps --no-audit --no-fund
COPY . .

# ---- Dev : serveur Slidev avec rechargement à chaud ----
FROM base AS dev
EXPOSE 3030
CMD ["npm", "run", "presentation"]

# ---- Export : Chromium + export PDF ----
FROM base AS export
RUN npx playwright install --with-deps chromium
CMD ["npm", "run", "export"]
