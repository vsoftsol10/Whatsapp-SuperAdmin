FROM node:22-slim
RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci && npx prisma generate
COPY . .
RUN mkdir -p /app/backups/super-admin && chown -R node:node /app
USER node
EXPOSE 5001
CMD ["node", "server.js"]