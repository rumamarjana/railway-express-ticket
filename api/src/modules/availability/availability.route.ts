import express, { type Request, type Response } from 'express';

export const availabilityRouter = express.Router();

availabilityRouter.get('/', (req: Request, res: Response) => {
  res.send('Availability main route is working');
});
availabilityRouter.get('/events', (req: Request, res: Response) => {
  res.send('Availability events route is working');
});