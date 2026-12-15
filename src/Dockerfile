# stage 1
FROM node:22-alpine AS builder

WORKDIR /app-0

COPY package*.json .

RUN npm install

COPY . .

RUN npm run build

#stage 2
FROM node:22-alpine AS production

WORKDIR /app

COPY --from=builder /app-0/package*.json ./

RUN npm ci --omit-dev

COPY --from=builder /app-0/dist ./dist

CMD [ "node","dist/server.js" ]
