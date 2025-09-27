# --- Stage 1: Build the Next.js app ---
FROM node:latest AS builder

# Set working directory
WORKDIR /app

# Copy package.json and lockfile first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Build the Next.js app
RUN npm run build

# --- Stage 2: Production runtime ---
FROM node:latest AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy only necessary files from builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Expose port 3000
EXPOSE 3000

# Start Next.js in production
CMD ["npm", "start"]
