import { ObjectId } from 'mongodb';

import { buildNewTrain, parseCreateTrainCommand } from './train.domain.ts';
import { type Train } from './train.model.ts';
import trainRepository from './train.repository.ts';

/** Staff-facing projection: the ObjectId is serialized as an opaque string id. */
export interface TrainResponse {
  id: string;
  name: string;
  number: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  timezone: 'Asia/Dhaka';
  fare: Train['fare'];
  capacity: number;
  confirmedCount: number;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
}

const toResponse = (train: Train): TrainResponse => ({
  id: train._id.toHexString(),
  name: train.name,
  number: train.number,
  origin: train.origin,
  destination: train.destination,
  departureTime: train.departureTime,
  arrivalTime: train.arrivalTime,
  timezone: train.timezone,
  fare: train.fare,
  capacity: train.capacity,
  confirmedCount: train.confirmedCount,
  createdByUserId: train.createdByUserId,
  createdAt: train.createdAt,
  updatedAt: train.updatedAt,
});

const loadAllTrains = async (): Promise<Train[]> => trainRepository.findAll();

/**
 * `createdByUserId` comes from the verified session (res.locals), not the body.
 * Capacity, confirmedCount, timezone and timestamps are set here by the server.
 */
const createTrain = async (body: unknown, createdByUserId: string): Promise<TrainResponse> => {
  const command = parseCreateTrainCommand(body);
  const now = new Date().toISOString();
  const train = buildNewTrain(command, createdByUserId, new ObjectId(), now);
  const created = await trainRepository.insert(train);
  return toResponse(created);
};

export default { loadAllTrains, createTrain };
