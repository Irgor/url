FROM node:24-alpine

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./

RUN npm ci

COPY . .

USER node
CMD ["node", "server.ts"]