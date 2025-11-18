import * as fastify from 'fastify';
type FastifyInstance = fastify.FastifyInstance;

import fetch from 'node-fetch';
// import { sendTwoFACode } from './2fa';
import { sendTwoFACode } from './2fa.js';


export async function registerOAuthRoutes(fastify: FastifyInstance) {
  // GitHub OAuth login
  fastify.get('/login', async (req, reply) => {
	const tournamentState = (req.query as any).tournament_state;
	const stateParam = tournamentState ? `&state=${encodeURIComponent(tournamentState)}` : ''; 
	const url = `https://github.com/login/oauth/authorize?client_id=${process.env.OAUTH_CLIENT_ID}&redirect_uri=${process.env.OAUTH_REDIRECT_URI}&scope=user%20user:email&prompt=login${stateParam}`;
	console.log(url)
	reply.redirect(url);
  });
  // OAuth callback → send 2FA
  fastify.get('/oauth/callback', async (req, reply) => {
	const code = (req.query as any).code;
	const state = (req.query as any).state; // jack
	if (!code) return reply.code(400).send('Missing code from GitHub');

	const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
	  method: 'POST',
	  headers: { 'Accept': 'application/json' },
	  body: new URLSearchParams({
		client_id: process.env.OAUTH_CLIENT_ID!,
		client_secret: process.env.OAUTH_CLIENT_SECRET!,
		code,
		redirect_uri: process.env.OAUTH_REDIRECT_URI!
	  })
	});
	const tokenData: { access_token: string } = await tokenRes.json() as any;
	const accessToken = tokenData.access_token;

	const userRes = await fetch('https://api.github.com/user', {
	  headers: { Authorization: `Bearer ${accessToken}` }
	});
	const user: { id: number; login: string; email: string | null } = await userRes.json() as any;

	let email = user.email;
	if (!email) {
	  const emailsRes = await fetch('https://api.github.com/user/emails', {
		headers: { Authorization: `Bearer ${accessToken}` }
	  });
	  const emails: { email: string; primary: boolean; verified: boolean }[] = await emailsRes.json() as any;
	  const primary = emails.find(e => e.primary && e.verified);
	  if (!primary) return reply.code(400).send('GitHub email not available');
	  email = primary.email;
	}
	sendTwoFACode(email);

	const redirectUrl = state
    ? `/?email=${encodeURIComponent(email)}&tournament_state=${encodeURIComponent(state)}`
    : `/?email=${encodeURIComponent(email)}`;
  reply.redirect(redirectUrl);

  });

}
