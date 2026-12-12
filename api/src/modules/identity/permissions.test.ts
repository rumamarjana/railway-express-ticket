import assert from 'node:assert/strict';
import test from 'node:test';

import { authorize, CAPABILITIES } from './permissions.ts';

// AC-UC-014-01 / AC-UC-013-03: only Admin may manage users and roles.
test('user and role management is Admin-only', () => {
  assert.deepEqual([...CAPABILITIES.MANAGE_USERS_ROLES], ['ADMIN']);
  assert.equal(authorize('ADMIN', 'MANAGE_USERS_ROLES').allowed, true);

  for (const role of ['OPERATOR', 'PASSENGER', 'STAFF', 'admin']) {
    const decision = authorize(role, 'MANAGE_USERS_ROLES');
    assert.equal(decision.allowed, false);
    if (!decision.allowed) assert.equal(decision.status, 403);
  }
});

// AC-UC-011-04 / AC-UC-012-02: staff capabilities are denied to Passengers.
test('train management and all-bookings are Operator or Admin only', () => {
  for (const capability of ['MANAGE_TRAINS', 'VIEW_ALL_BOOKINGS'] as const) {
    assert.deepEqual([...CAPABILITIES[capability]], ['OPERATOR', 'ADMIN']);
    assert.equal(authorize('OPERATOR', capability).allowed, true);
    assert.equal(authorize('ADMIN', capability).allowed, true);
    assert.equal(authorize('PASSENGER', capability).allowed, false);
  }
});

// PERM-004 / PERM-005: passenger capabilities stay passenger-only.
test('booking and own-history capabilities are Passenger-only', () => {
  for (const capability of ['BOOK_TICKETS', 'VIEW_OWN_BOOKINGS'] as const) {
    assert.deepEqual([...CAPABILITIES[capability]], ['PASSENGER']);
    assert.equal(authorize('PASSENGER', capability).allowed, true);
    assert.equal(authorize('OPERATOR', capability).allowed, false);
    assert.equal(authorize('ADMIN', capability).allowed, false);
  }
});

// AC-UC-014-02: a missing or spoofed role never grants access.
test('missing, malformed and unapproved roles are never authorized', () => {
  for (const capability of Object.keys(CAPABILITIES) as (keyof typeof CAPABILITIES)[]) {
    for (const role of [undefined, null, 7, {}, '']) {
      const decision = authorize(role, capability);
      assert.equal(decision.allowed, false);
      if (!decision.allowed) {
        assert.equal(decision.status, typeof role === 'string' ? 403 : 401);
      }
    }
  }
});
