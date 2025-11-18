import { FastifyInstance } from "fastify";
import { registerOAuthRoutes } from "./oauth.js";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: any;
  }
}

export default async function routes(fastify: FastifyInstance) {
  // Register GitHub OAuth routes
  await registerOAuthRoutes(fastify);

  // Verify 2FA → issue JWT
  fastify.post("/verify-2fa", async (req, reply) => {
    const { email, code } = req.body as { email: string; code: string };

    // Input validation
    if (!email || !code) {
      console.log("Validation failed:", { error: "Email and code are required", received: { email, code } });
      return reply.code(400).send({ error: "Email and code are required" });
    }

    try {
      const { verifyTwoFACode } = await import("./2fa.js");
      if (!verifyTwoFACode(email, code)) {
        console.log("2FA verification failed:", { email, code });
        return reply.code(401).send({ error: "Invalid 2FA code" });
      }

      const jwt = fastify.jwt.sign({ email });
      return { token: jwt };
    } catch (err) {
      console.error("2FA verification error:", err);
      return reply.code(500).send({ error: "Internal server error" });
    }
  });
}