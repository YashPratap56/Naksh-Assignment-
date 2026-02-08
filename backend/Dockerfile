FROM node:18-alpine
WORKDIR /app

# Copy package files first to leverage Docker cache
COPY package.json package-lock.json* ./
RUN npm install --production

COPY . .
EXPOSE 5000
CMD ["node", "src/index.js"]
