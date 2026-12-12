import { ObjectId } from 'mongodb';

import { type UserAccount, type UserRole } from './user.domain.ts';
import { userCollection, type UserRecord } from './user.model.ts';

const toUserAccount = (record: UserRecord): UserAccount => ({
  id: record._id.toHexString(),
  name: record.name,
  email: record.email,
  role: record.role as UserRole,
});

const listUsers = async (): Promise<UserAccount[]> => {
  const records = await userCollection.find({}, { sort: { createdAt: 1 } }).toArray();
  return records.map(toUserAccount);
};

const updateRole = async (userId: string, role: UserRole): Promise<UserAccount | null> => {
  if (!ObjectId.isValid(userId)) return null;

  const updated = await userCollection.findOneAndUpdate(
    { _id: new ObjectId(userId) },
    { $set: { role, updatedAt: new Date().toISOString() } },
    { returnDocument: 'after', includeResultMetadata: false },
  );

  return updated ? toUserAccount(updated) : null;
};

export default { listUsers, updateRole };
