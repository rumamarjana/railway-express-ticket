import { type NextFunction, type Request, type Response } from 'express';

import { auth } from '../../config/auth.ts';
import { authorize, type Capability } from './permissions.ts';

const sendError = (res: Response, status: number, code: string, message: string) => {
  res.status(status).send({ error: { code, message } });
};

/**
 * Single server-side gate for a capability. It resolves the Better Auth session
 * from request headers and derives the role from it; request bodies, query
 * strings and client-supplied role claims are never consulted.
 */
export const requireCapability = (capability: Capability) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) {
      if (value === undefined) continue;
      if (Array.isArray(value)) {
        for (const item of value) headers.append(name, item);
      } else {
        headers.set(name, value);
      }
    }

    let session;
    try {
      session = await auth.api.getSession({ headers });
    } catch {
      sendError(res, 503, 'AUTH_UNAVAILABLE', 'Could not verify the session.');
      return;
    }

    const user = session?.user as { id?: unknown; role?: unknown } | undefined;
    const decision = authorize(user?.role, capability);
    if (!decision.allowed) {
      sendError(res, decision.status, decision.code, decision.message);
      return;
    }

    res.locals.userId = user?.id;
    res.locals.role = user?.role;
    next();
  };
