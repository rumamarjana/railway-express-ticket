import { Router } from 'express';

import { requireCapability } from '../identity/require-capability.ts';
import trainController from './train.controller.ts';

export const trainRouter = Router();

// Public train search (PERM-001) stays open; only staff creation is gated (PERM-007).
trainRouter.get('/', trainController.getAllTrains);
trainRouter.post('/', requireCapability('MANAGE_TRAINS'), trainController.createTrain);
