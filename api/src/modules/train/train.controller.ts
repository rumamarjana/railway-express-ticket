import { type Request, type Response } from 'express';

import {
  CapacityChangeForbiddenError,
  TrainValidationError,
} from './train.domain.ts';
import trainService from './train.service.ts';

const sendError = (res: Response, status: number, code: string, message: string) => {
  res.status(status).send({ error: { code, message } });
};

const getAllTrains = async (_req: Request, res: Response) => {
  const trains = await trainService.loadAllTrains();
  res.send({ trains });
};

/**
 * PERM-007: authorization is enforced by requireCapability('MANAGE_TRAINS') in
 * the route. The creator id is read from the session-derived res.locals value;
 * no request field can influence it.
 */
const createTrain = async (req: Request, res: Response) => {
  if (!req.is('application/json')) {
    sendError(res, 415, 'UNSUPPORTED_MEDIA_TYPE', 'Send a JSON body.');
    return;
  }

  const creatorId: unknown = res.locals.userId;
  if (typeof creatorId !== 'string' || creatorId.trim() === '') {
    sendError(res, 401, 'UNAUTHENTICATED', 'Sign in required.');
    return;
  }

  try {
    const train = await trainService.createTrain(req.body, creatorId);
    res.status(201).send({ train });
  } catch (error) {
    if (error instanceof CapacityChangeForbiddenError) {
      sendError(res, 403, 'CAPACITY_CHANGE_FORBIDDEN', error.message);
      return;
    }
    if (error instanceof TrainValidationError) {
      sendError(res, 400, 'VALIDATION_ERROR', error.message);
      return;
    }
    throw error;
  }
};

export default { getAllTrains, createTrain };
