import assert from 'node:assert/strict';
import test from 'node:test';

import { auth } from './auth.ts';

// AC-UC-001-02: a requested staff role must never be granted at registration.
test('role is server-owned and defaults to PASSENGER', () => {
  const role = auth.options.user?.additionalFields?.role;

  assert.ok(role, 'role must be an additional field on user');
  assert.equal(role.type, 'string');
  assert.equal(role.input, false, 'clients must not be able to submit a role');
  assert.equal(role.defaultValue, 'PASSENGER');
});

test('email/password is enabled and email verification is not required', () => {
  assert.equal(auth.options.emailAndPassword?.enabled, true);
  assert.equal(auth.options.emailAndPassword?.requireEmailVerification, false);
  assert.equal(auth.options.emailVerification?.sendOnSignUp, false);
  assert.deepEqual(auth.options.trustedOrigins, ['http://localhost:3000']);
});
