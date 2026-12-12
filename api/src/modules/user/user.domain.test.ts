import assert from 'node:assert/strict';
import test from 'node:test';

import { isAllowedRole, USER_ROLES } from './user.domain.ts';

// AC-UC-013-04: only the three approved role values may ever be stored.
test('only PASSENGER, OPERATOR, and ADMIN are accepted', () => {
  assert.deepEqual(USER_ROLES, ['PASSENGER', 'OPERATOR', 'ADMIN']);

  for (const role of USER_ROLES) {
    assert.equal(isAllowedRole(role), true);
  }
});

test('other role values are rejected', () => {
  for (const role of ['passenger', 'STAFF', '', 'ADMIN_EXTRA', 7, null, { role: 'ADMIN' }]) {
    assert.equal(isAllowedRole(role), false);
  }
});
