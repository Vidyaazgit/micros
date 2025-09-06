# syntax=docker/dockerfile:1
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev || npm i --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
