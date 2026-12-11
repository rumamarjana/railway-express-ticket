import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { client, db } from './db.ts';

const secret = process.env.BETTER_AUTH_SECRET;

if (!secret) {
  throw new Error('BETTER_AUTH_SECRET is not set. Add it to api/.env.');
}

/**
 * Better Auth owns /api/auth/* on the TypeScript server.
 * The role field is server-owned: `input: false` means no client payload can
 * set it, and `defaultValue` assigns PASSENGER to every self-registered user.
 */
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:5000',
  secret,
  trustedOrigins: [process.env.WEB_URL ?? 'http://localhost:3000'],
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  emailVerification: {
    sendOnSignUp: false,
    sendOnSignIn: false,
  },
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: true,
        input: false,
        defaultValue: 'PASSENGER',
      },
    },
  },
});
