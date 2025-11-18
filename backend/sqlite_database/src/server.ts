import dotenv from "dotenv";
import Fastify from "fastify";
import routes from "./routes.js";
import cors from '@fastify/cors';
import { initDb } from './db.js';

dotenv.config();

// Create Fastify instance
const fastify = Fastify({ logger: true });

fastify.register(cors);

// Start server
const start = async () => {
  try {
    await initDb();
    fastify.register(routes);
    const port = Number(process.env.SQLITE_DB_HOST_PORT) || 3002;
    await fastify.listen({ port, host: "0.0.0.0" });
    console.log(`🚀 Server running at http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
