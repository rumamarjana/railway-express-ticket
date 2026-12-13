import { type ObjectId } from 'mongodb';

import {
  TRAIN_CAPACITY,
  TRAIN_TIMEZONE,
  type Money,
  type Train,
} from './train.model.ts';

/** FR-020 / AC-US-007-01: the only fields a staff member may submit at creation. */
export interface CreateTrainCommand {
  name: string;
  number: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  fare: Money;
}

const TEXT_FIELDS = [
  'name',
  'number',
  'origin',
  'destination',
  'departureTime',
  'arrivalTime',
] as const;

const ALLOWED_FIELDS = [...TEXT_FIELDS, 'fare'] as const;

export class TrainValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TrainValidationError';
  }
}

/** API_DESIGN.md 6.3: server-owned fields get a specific 403, not a generic 400. */
export class CapacityChangeForbiddenError extends Error {
  constructor() {
    super('capacity and confirmedCount are server-owned and cannot be supplied.');
    this.name = 'CapacityChangeForbiddenError';
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const requireText = (body: Record<string, unknown>, field: string): string => {
  const value = body[field];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new TrainValidationError(`${field} is required and must be a non-empty string.`);
  }
  return value.trim();
};

const parseFare = (value: unknown): Money => {
  if (!isRecord(value)) {
    throw new TrainValidationError('fare is required and must be an object.');
  }

  const unknownFareFields = Object.keys(value).filter(
    (key) => key !== 'amountMinor' && key !== 'currency',
  );
  if (unknownFareFields.length > 0) {
    throw new TrainValidationError(`Unexpected fare field(s): ${unknownFareFields.join(', ')}.`);
  }
  if (!Number.isSafeInteger(value.amountMinor) || (value.amountMinor as number) <= 0) {
    throw new TrainValidationError('fare.amountMinor must be a positive integer.');
  }
  if (value.currency !== 'BDT') {
    throw new TrainValidationError('fare.currency must be "BDT".');
  }

  return { amountMinor: value.amountMinor as number, currency: 'BDT' };
};

/**
 * Minimal structural validation only (AMB-012): exact formatting of names and
 * times is deferred. Server-owned fields are rejected before unknown fields so
 * callers get the documented CAPACITY_CHANGE_FORBIDDEN response.
 */
export const parseCreateTrainCommand = (body: unknown): CreateTrainCommand => {
  if (!isRecord(body)) {
    throw new TrainValidationError('A JSON object is required.');
  }

  if ('capacity' in body || 'confirmedCount' in body) {
    throw new CapacityChangeForbiddenError();
  }

  const unknownFields = Object.keys(body).filter(
    (key) => !(ALLOWED_FIELDS as readonly string[]).includes(key),
  );
  if (unknownFields.length > 0) {
    throw new TrainValidationError(`Unexpected field(s): ${unknownFields.join(', ')}.`);
  }

  return {
    name: requireText(body, 'name'),
    number: requireText(body, 'number'),
    origin: requireText(body, 'origin'),
    destination: requireText(body, 'destination'),
    departureTime: requireText(body, 'departureTime'),
    arrivalTime: requireText(body, 'arrivalTime'),
    fare: parseFare(body.fare),
  };
};

/**
 * Assembles the stored document. Every server-owned value — including the
 * ownership anchor `createdByUserId` — is supplied here, never by the client.
 */
export const buildNewTrain = (
  command: CreateTrainCommand,
  createdByUserId: string,
  id: ObjectId,
  now: string,
): Train => ({
  _id: id,
  ...command,
  timezone: TRAIN_TIMEZONE,
  capacity: TRAIN_CAPACITY,
  confirmedCount: 0,
  createdByUserId,
  createdAt: now,
  updatedAt: now,
});
