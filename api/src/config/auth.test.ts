import assert from 'node:assert/strict';
import test from 'node:test';

import { auth } from './auth.ts';

const roleField = auth.options.user?.additionalFields?.role;

// ADR-0011 (development phase): signup may submit a validated uppercase role.
test('signup accepts a role, validates it, and defaults to PASSENGER', () => {
  assert.ok(roleField, 'role must be an additional field on user');
  assert.equal(roleField.type, 'string');
  assert.equal(roleField.input, true, 'signup must be able to submit a role');
  assert.equal(roleField.defaultValue, 'PASSENGER');

  const validate = roleField.validator?.input?.['~standard'].validate;
  assert.ok(validate, 'role must be validated before it is stored');

  for (const role of ['PASSENGER', 'OPERATOR', 'ADMIN']) {
    assert.deepEqual(validate(role), { value: role });
  }
  for (const invalid of ['passenger', 'admin', 'STAFF', '', undefined, null, 1]) {
    const result = validate(invalid);
    assert.ok('issues' in result, `${String(invalid)} must be rejected`);
  }
});

test('profile updates cannot change role', async () => {
  const before = auth.options.databaseHooks?.user?.update?.before;
  assert.ok(before, 'a user-update hook must guard role changes');

  await assert.rejects(
    () => before({ role: 'ADMIN' } as Parameters<typeof before>[0]),
    /Role cannot be changed from the profile endpoint/
  );
  await before({ name: 'Example' } as Parameters<typeof before>[0]);
});

test('email/password is enabled and email verification is not required', () => {
  assert.equal(auth.options.emailAndPassword?.enabled, true);
  assert.equal(auth.options.emailAndPassword?.requireEmailVerification, false);
  assert.equal(auth.options.emailVerification?.sendOnSignUp, false);
  assert.deepEqual(auth.options.trustedOrigins, ['http://localhost:3000']);
});
