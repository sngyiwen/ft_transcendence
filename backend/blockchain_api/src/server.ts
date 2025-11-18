import Fastify from "fastify";
import routes from "./routes.js";
import cors from '@fastify/cors';
import fastifyJwt from "@fastify/jwt";

import dotenv from "dotenv";
dotenv.config();


const { BLOCKCHAIN_HOST_PORT} = process.env;

const fastify = Fastify({ logger: true });

fastify.register(fastifyJwt, {
  secret: process.env.JWT_SECRET as string
});
fastify.register(cors);

// Register routes
fastify.register(routes);

// Start server
const start = async () => {
  try {
    const port = Number(process.env.BLOCKCHAIN_HOST_PORT);
    await fastify.listen({ port, host: "0.0.0.0" });
    console.log(`🚀 Server running at http://localhost:${BLOCKCHAIN_HOST_PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();



