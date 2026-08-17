// server.js - Entry point for the Fastify application
const fastify = require('fastify')({
  logger: true
});

// Register a simple route
fastify.get('/', async (request, reply) => {
  return { message: 'Hello from Fastify!' };
});

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  return { status: 'ok' };
});

// mockup
// auth
fastify.post('/auth', async (request, reply) => {
  return { status: 'ok' };
});
fastify.post('/auth/login', async (request, reply) => {
  return { status: 'ok' };
});
fastify.post('/auth/logout', async (request, reply) => {
  return { status: 'ok' };
});

//repos from user
fastify.post('/repos', async (request, reply) => {
  return { status: 'ok' };
});
fastify.get('/repos/login', async (request, reply) => {
  return { status: 'ok' };
});
fastify.get('/repos/:id', async (request, reply) => {
  return { status: 'ok' };
});
fastify.delete('/repos/:id', async (request, reply) => {
  return { status: 'ok' };
});


// Start the server
const start = async () => {
  try {
    // Bind to 0.0.0.0 so Docker can expose the port
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
