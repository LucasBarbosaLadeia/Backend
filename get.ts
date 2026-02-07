import type { FastifyRequest, FastifyReply } from 'fastify';

export function healthGetHandler(_req: FastifyRequest, res: FastifyReply) {res.status(200).send('ok');}

