import { type ObjectId } from 'mongodb';

import { db } from '../../config/db.ts';

/** Better Auth's `user` collection. Only the fields this module reads are typed. */
export interface UserRecord {
  _id: ObjectId;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}

export const userCollection = db.collection<UserRecord>('user');
