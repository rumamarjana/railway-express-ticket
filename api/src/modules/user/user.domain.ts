/**
 * UC-013 / AC-UC-013-04: these are the only approved role values.
 * The server validates every role it stores; clients never define the set.
 */
export const USER_ROLES = ['PASSENGER', 'OPERATOR', 'ADMIN'] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export const isAllowedRole = (value: unknown): value is UserRole =>
  typeof value === 'string' && (USER_ROLES as readonly string[]).includes(value);

export class InvalidRoleError extends Error {
  constructor() {
    super('Role must be one of PASSENGER, OPERATOR, or ADMIN.');
    this.name = 'InvalidRoleError';
  }
}

export class UserNotFoundError extends Error {
  constructor() {
    super('User not found.');
    this.name = 'UserNotFoundError';
  }
}
