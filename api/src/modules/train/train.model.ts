import type { ObjectId } from 'mongodb';

/** Server-owned constants — clients can never supply or change these. */
export const TRAIN_CAPACITY = 100;
export const TRAIN_TIMEZONE = 'Asia/Dhaka' as const;

export interface Money {
  amountMinor: number;
  currency: 'BDT';
}

/**
 * Stored `trains` document (COLLECTION_SCHEMAS.md 3.1).
 * `createdByUserId` is the Better Auth user id resolved from the session at
 * creation time. It is the ownership anchor for future staff edit/delete/read
 * scoping; it is never taken from the request body.
 */
export interface Train {
  _id: ObjectId;
  name: string;
  number: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  timezone: 'Asia/Dhaka';
  fare: Money;
  capacity: number;
  confirmedCount: number;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
}
