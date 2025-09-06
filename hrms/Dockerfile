# syntax=docker/dockerfile:1
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev || npm i --only=production
COPY . .
EXPOSE 5005
CMD ["node", "server.js"]
