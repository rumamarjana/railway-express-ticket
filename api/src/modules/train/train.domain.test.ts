import assert from 'node:assert/strict';
import test from 'node:test';
import { ObjectId } from 'mongodb';

import {
  buildNewTrain,
  CapacityChangeForbiddenError,
  parseCreateTrainCommand,
  TrainValidationError,
} from './train.domain.ts';
import { TRAIN_CAPACITY, TRAIN_TIMEZONE } from './train.model.ts';

const validBody = {
  name: ' Dhaka Express ',
  number: 'EX-101',
  origin: 'Dhaka',
  destination: 'Chattogram',
  departureTime: '08:30',
  arrivalTime: '17:45',
  fare: { amountMinor: 85000, currency: 'BDT' },
};

// FR-020 / AC-US-007-01: staff may create a train with the approved fields only.
test('valid create body is normalized and accepted', () => {
  const command = parseCreateTrainCommand(validBody);
  assert.equal(command.name, 'Dhaka Express');
  assert.equal(command.number, 'EX-101');
  assert.deepEqual(command.fare, { amountMinor: 85000, currency: 'BDT' });
});

// API_DESIGN.md 6.3 / EX-006: server-owned fields get the specific 403 code.
test('capacity and confirmedCount are rejected as server-owned', () => {
  for (const field of ['capacity', 'confirmedCount']) {
    assert.throws(
      () => parseCreateTrainCommand({ ...validBody, [field]: 100 }),
      CapacityChangeForbiddenError,
    );
  }
});

test('unknown fields and malformed fares are rejected', () => {
  assert.throws(
    () => parseCreateTrainCommand({ ...validBody, status: 'ACTIVE' }),
    TrainValidationError,
  );
  assert.throws(
    () => parseCreateTrainCommand({ ...validBody, createdByUserId: 'spoofed' }),
    TrainValidationError,
  );
  assert.throws(
    () => parseCreateTrainCommand({ ...validBody, fare: { amountMinor: 10, currency: 'USD' } }),
    TrainValidationError,
  );
  assert.throws(
    () => parseCreateTrainCommand({ ...validBody, fare: { amountMinor: 0, currency: 'BDT' } }),
    TrainValidationError,
  );
});

test('missing or empty required fields are rejected', () => {
  for (const field of ['name', 'number', 'origin', 'destination', 'departureTime', 'arrivalTime']) {
    const body = { ...validBody } as Record<string, unknown>;
    delete body[field];
    assert.throws(() => parseCreateTrainCommand(body), TrainValidationError);
  }
  assert.throws(
    () => parseCreateTrainCommand({ ...validBody, name: '   ' }),
    TrainValidationError,
  );
  assert.throws(() => parseCreateTrainCommand(null), TrainValidationError);
});

// The ownership requirement: the session-derived creator id is persisted, and
// server-owned fields are fixed at creation for future owner-scoped edits.
test('new train stores the session creator and server-owned values', () => {
  const command = parseCreateTrainCommand(validBody);
  const id = new ObjectId();
  const now = '2026-12-13T00:00:00.000Z';
  const operatorId = 'operator-user-id-from-session';

  const train = buildNewTrain(command, operatorId, id, now);

  assert.equal(train.createdByUserId, operatorId);
  assert.equal(train.capacity, TRAIN_CAPACITY);
  assert.equal(train.confirmedCount, 0);
  assert.equal(train.timezone, TRAIN_TIMEZONE);
  assert.equal(train.createdAt, now);
  assert.equal(train.updatedAt, now);
  assert.deepEqual(train._id, id);
});
