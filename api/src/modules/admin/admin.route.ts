import { Router } from 'express';

import { requireCapability } from '../identity/require-capability.ts';
import adminController from './admin.controller.ts';

export const adminRouter = Router();

// PERM-009: user/role management is Admin-only, checked from the session on
// every request. User logic lives in modules/user; admin supplies the HTTP surface.
adminRouter.use(requireCapability('MANAGE_USERS_ROLES'));

adminRouter.get('/users', adminController.listUsers);
adminRouter.patch('/users/:userId/role', adminController.changeUserRole);
