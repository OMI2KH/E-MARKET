# backend/Dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files and install dependencies first (caching)
COPY package.json package-lock.json ./
RUN npm ci --production

# Copy the rest of the app
COPY . .

# Expose port (match your app)
EXPOSE 5000

# Start the app
CMD ["node", "src/app.js"]
