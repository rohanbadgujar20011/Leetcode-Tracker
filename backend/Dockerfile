# Backend Dockerfile
FROM node:20-alpine AS base
WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY . .

ENV NODE_ENV=production \
    PORT=5000

EXPOSE 5000

CMD ["npm", "start"]


