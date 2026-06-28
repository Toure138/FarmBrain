# ============================================================
# FarmBrain — image unique : build Angular + serveur Express
# ============================================================

# --- Stage 1 : build du frontend Angular ---------------------
FROM node:24-alpine AS web
WORKDIR /web
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# --- Stage 2 : runtime (Node sert le site + l'API) -----------
FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3100

# Dépendances serveur uniquement (prod)
COPY server/package*.json ./server/
RUN cd server && npm install --omit=dev && npm cache clean --force

# Code serveur + données
COPY server/ ./server/

# Build Angular copié à l'emplacement attendu par server/index.js
# (server sert ../frontend/dist/frontend/browser)
COPY --from=web /web/dist/frontend ./frontend/dist/frontend

EXPOSE 3100
CMD ["node", "server/index.js"]
