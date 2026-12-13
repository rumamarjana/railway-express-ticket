import { db } from '../../config/db.ts';

import { type Train } from './train.model.ts';

// MongoDB access stays in the repository; no domain or HTTP layer talks to the driver.
export const trainCollection = db.collection<Train>('trains');

const findAll = async (): Promise<Train[]> => trainCollection.find().toArray();

const insert = async (train: Train): Promise<Train> => {
  await trainCollection.insertOne(train);
  return train;
};

export default { findAll, insert };
