import express, { type Express, type Request, type Response } from 'express';
import { toNodeHandler } from 'better-auth/node';
import router from './routes/index.ts';
import { auth } from './config/auth.ts';

const app: Express = express();

const webOrigin = process.env.WEB_URL ?? 'http://localhost:3000';

// The client is a separate deployable, so browser requests to /api/auth/*
// are cross-origin. Keep cookie credentials permitted for the approved web origin.
app.use((req: Request, res: Response, next) => {
  res.setHeader('Access-Control-Allow-Origin', webOrigin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.status(204).end();
    return;
  }

  next();
});

// Better Auth owns /api/auth/* and reads the raw request body itself,
// so it must be mounted before express.json().
const authHandler = toNodeHandler(auth);
app.all('/api/auth/*splat', authHandler);

app.use(express.json());

// Api routes
app.use('/api/v1', router);
app.get('/', (req: Request, res: Response) => {
  res.send('Rail API is running');
});

export default app;
