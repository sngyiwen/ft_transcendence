import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Fastify from "fastify";
import fastifyCors from "@fastify/cors";
import fastifyJwt from "@fastify/jwt";
import fastifyStatic from "@fastify/static";
import { registerJWT } from "./jwt.js";
import routes from "./routes.js";

dotenv.config();

// ES module __dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create Fastify instance
const fastify = Fastify({ logger: true });

// Register plugins
fastify.register(fastifyCors, { origin: "*" });
fastify.register(fastifyJwt, { secret: process.env.JWT_SECRET! });
fastify.register(fastifyStatic, {
  root: path.join(__dirname, "../dist"),
  prefix: "/",
});

// JWT authentication
registerJWT(fastify);

// Start server
const start = async () => {
  try {
    const requiredVars = [
      "JWT_SECRET",
      "OAUTH_CLIENT_ID",
      "OAUTH_CLIENT_SECRET",
      "OAUTH_REDIRECT_URI",
    ];
    for (const v of requiredVars) {
      if (!process.env[v]) throw new Error(`Missing ${v} in .env`);
    }
	fastify.register(routes);
    const port = Number(process.env.HOST_PORT) || 3003;
    await fastify.listen({ port, host: "0.0.0.0" });
    console.log(`🚀 Server running at http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();