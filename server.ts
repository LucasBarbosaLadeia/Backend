import Fastify from 'fastify';
import { healthGetHandler } from './get.js';

const fastify = Fastify({ logger: true });

fastify.get('/health', healthGetHandler);

fastify.get('/', async (request, reply) => {
  return { message: 'Server is running', health: '/health' };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });} catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}
start()