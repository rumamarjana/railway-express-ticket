import { Router } from 'express';

import adminController from './admin.controller.ts';

export const adminRouter = Router();

// User logic lives in modules/user; admin only supplies the HTTP surface.
// No admin gate yet (see controller).
adminRouter.get('/users', adminController.listUsers);
adminRouter.patch('/users/:userId/role', adminController.changeUserRole);
