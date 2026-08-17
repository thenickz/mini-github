# Use Alpine for a small base image
FROM oven/bun:1-alpine

WORKDIR /app

# Create non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy package files for dependency caching
COPY package.json bun.lockb ./

# Install only production dependencies
RUN bun install --frozen-lockfile --production

# Copy application source
COPY . .

# Set ownership to non-root user
RUN chown -R appuser:appgroup /app

USER appuser

# Set environment to production
ENV NODE_ENV=production

EXPOSE 3000

# Start the Fastify server
CMD ["bun", "server.js"]
