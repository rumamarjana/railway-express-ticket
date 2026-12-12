import {
  InvalidRoleError,
  isAllowedRole,
  type UserAccount,
  UserNotFoundError,
} from './user.domain.ts';
import userRepository from './user.repository.ts';

/**
 * UC-013: user reads and role changes live here so other modules can reuse them.
 * Caller authorization is intentionally not enforced yet; see the TODO in
 * admin.controller.ts.
 */
const listUsers = async (): Promise<UserAccount[]> => userRepository.listUsers();

const changeUserRole = async (userId: string, role: unknown): Promise<UserAccount> => {
  if (!isAllowedRole(role)) throw new InvalidRoleError();

  const updated = await userRepository.updateRole(userId, role);
  if (!updated) throw new UserNotFoundError();

  return updated;
};

export default { listUsers, changeUserRole };
