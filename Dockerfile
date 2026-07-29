# --- Fase 6: contenedor del dev server de Metro (Expo) ---
# Esto NO ejecuta la app en un dispositivo/simulador — solo sirve el bundle JS
# y el manifiesto/QR que Expo Go o un dev client consumen desde fuera.

FROM node:22-slim

WORKDIR /usr/src/app

RUN corepack enable && corepack prepare pnpm@10.30.0 --activate

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 8081

CMD ["npx", "expo", "start", "--host", "lan"]
