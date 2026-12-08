import { type Request, type Response } from 'express';

import trainservice from './train.service.ts';

 const getAllTrains = async(req: Request, res: Response) => {
 const trains =await trainservice.loadAllTrains();
  res.send({ trains: trains });
}

export default {
  getAllTrains,
};