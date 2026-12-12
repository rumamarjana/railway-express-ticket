import { APIError, betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';

import { isAllowedRole } from '../modules/user/user.domain.ts';
import { client, db } from './db.ts';

const secret = process.env.BETTER_AUTH_SECRET;

if (!secret) {
  throw new Error('BETTER_AUTH_SECRET is not set. Add it to api/.env.');
}

/**
 * ADR-0011 (development phase only): signup may submit an uppercase role.
 * The validator rejects anything outside USER_ROLES, and the default is still
 * PASSENGER. Profile updates must not change role — that stays Admin-only via
 * the guarded /api/v1/admin route. Revert this exception before production.
 */
const roleFieldValidator = {
  '~standard': {
    version: 1 as const,
    vendor: 'railway-express',
    validate: (value: unknown) =>
      isAllowedRole(value)
        ? { value }
        : { issues: [{ message: 'Role must be one of PASSENGER, OPERATOR, or ADMIN.' }] },
  },
};

/**
 * Better Auth owns /api/auth/* on the TypeScript server and persists the role
 * on the MongoDB `user` collection. All role reads elsewhere come from the
 * verified session, never from request input.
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
        input: true,
        defaultValue: 'PASSENGER',
        validator: { input: roleFieldValidator },
      },
    },
  },
  databaseHooks: {
    user: {
      update: {
        before: async (user) => {
          if ('role' in user) {
            throw APIError.fromStatus('BAD_REQUEST', {
              message: 'Role cannot be changed from the profile endpoint.',
            });
          }
        },
      },
    },
  },
});
