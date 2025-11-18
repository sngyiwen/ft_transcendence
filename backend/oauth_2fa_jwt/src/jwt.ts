import * as fastify from 'fastify';
type FastifyInstance = fastify.FastifyInstance;


export function registerJWT(fastify: FastifyInstance) {
  // JWT authentication decorator
  fastify.decorate('authenticate', async (request: any, reply: any) => {
	try {
	  await request.jwtVerify();
	} catch {
	  reply.code(401).send({ error: 'Unauthorized' })
	}
  });
}
