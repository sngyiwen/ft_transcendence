import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { getDB } from "./db.js";

export default async function routes(fastify: FastifyInstance) {
	const db = getDB();

	

	// Endpoint to increment total games played
	fastify.post("/play", async (request: FastifyRequest, reply: FastifyReply) => {
		const { username } = request.body as { username?: string };

		// Validation: Check if username exists
		if (!username || typeof username !== "string") {
			console.log("Validation failed:", { error: "Username is required and must be a string", received: username });
			return reply.status(400).send({ error: "Username is required and must be a string" });
		}

		// Validation: Length check
		if (username.length < 1 || username.length > 20) {
			console.log("Validation failed:", { error: "Username must be between 1 and 20 characters", received: username });
			return reply.status(400).send({ error: "Username must be between 1 and 20 characters" });
		}


		try {
			// Insert or update
			await db.run(
				`INSERT INTO users (username, totalGamesPlayed, createdAt, modifiedAt)
				VALUES (?, 1, datetime('now', '+08:00'), datetime('now', '+08:00'))
				ON CONFLICT(username) DO UPDATE SET
				totalGamesPlayed = totalGamesPlayed + 1,
				modifiedAt = datetime('now', '+08:00')`,
				[username]
			);

			const user = await db.get(
				`SELECT username, totalGamesPlayed FROM users WHERE username = ?`,
				[username]
			);

			return reply.send(user);

		} catch (err) {
			console.error("Database error:", err);
			return reply.status(500).send({ error: "Internal server error" });
		}
	});

	// Endpoint to get all users
	fastify.get("/users", async () => {
		return db.all(`SELECT username, totalGamesPlayed, createdAt, modifiedAt FROM users`);
	});

	// Endpoint to get top 5 users
	fastify.get("/mostplay", async (request: FastifyRequest, reply: FastifyReply) => {
		try {
			const players = await db.all(`
				SELECT username, totalGamesPlayed 
				FROM users 
				ORDER BY totalGamesPlayed DESC 
				LIMIT 5
			`);

			const response = {
				topUsers: players.map((player) => ({
					username: player.username,
					games: player.totalGamesPlayed,
				})),
			};

			return reply.send(response);
		} catch (err) {
			console.error("Failed to get top players:", err);
			return reply.status(500).send({ error: "Failed to get top players" });
		}
	});
}
