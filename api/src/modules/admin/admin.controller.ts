import { type Request, type Response } from 'express';

import { InvalidRoleError, UserNotFoundError } from '../user/user.domain.ts';
import userService from '../user/user.service.ts';

/**
 * TODO(UC-013 / AC-UC-013-03): before these handlers are reachable in
 * production, resolve the session with `auth.api.getSession({ headers: req.headers })`
 * and require `ADMIN` for both endpoints. They are intentionally ungated while
 * the dashboard screens are being built out one at a time.
 */

const sendError = (res: Response, status: number, code: string, message: string) => {
  res.status(status).send({ error: { code, message } });
};

const listUsers = async (_req: Request, res: Response) => {
  const users = await userService.listUsers();
  res.send({ users });
};

const changeUserRole = async (req: Request, res: Response) => {
  if (!req.is('application/json')) {
    sendError(res, 415, 'UNSUPPORTED_MEDIA_TYPE', 'Send a JSON body.');
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    sendError(res, 400, 'VALIDATION_ERROR', 'A JSON object is required.');
    return;
  }

  const { role, ...rest } = body;
  const unknownFields = Object.keys(rest);
  if (unknownFields.length > 0) {
    sendError(res, 400, 'VALIDATION_ERROR', `Unexpected field(s): ${unknownFields.join(', ')}.`);
    return;
  }

  try {
    const user = await userService.changeUserRole(String(req.params.userId), role);
    res.send(user);
  } catch (error) {
    if (error instanceof InvalidRoleError) {
      sendError(res, 400, 'VALIDATION_ERROR', error.message);
      return;
    }
    if (error instanceof UserNotFoundError) {
      sendError(res, 404, 'NOT_FOUND', error.message);
      return;
    }
    throw error;
  }
};

export default { listUsers, changeUserRole };
