import { type UserRole } from '../user/user.domain.ts';

/**
 * Approved capability matrix from docs/requirements/SRS.md (PERM-001..013).
 * Only capabilities with a server-side surface are encoded here. The role is
 * always supplied by the verified session, never by the request.
 */
export const CAPABILITIES = {
  BOOK_TICKETS: ['PASSENGER'],
  VIEW_OWN_BOOKINGS: ['PASSENGER'],
  VIEW_ALL_BOOKINGS: ['OPERATOR', 'ADMIN'],
  MANAGE_TRAINS: ['OPERATOR', 'ADMIN'],
  MANAGE_USERS_ROLES: ['ADMIN'],
} as const satisfies Record<string, readonly UserRole[]>;

export type Capability = keyof typeof CAPABILITIES;

export type AuthorizationDecision =
  | { allowed: true }
  | {
      allowed: false;
      status: 401 | 403;
      code: 'UNAUTHENTICATED' | 'FORBIDDEN';
      message: string;
    };

export const authorize = (role: unknown, capability: Capability): AuthorizationDecision => {
  if (typeof role !== 'string') {
    return {
      allowed: false,
      status: 401,
      code: 'UNAUTHENTICATED',
      message: 'Sign in required.',
    };
  }

  if (!(CAPABILITIES[capability] as readonly string[]).includes(role)) {
    return {
      allowed: false,
      status: 403,
      code: 'FORBIDDEN',
      message: 'You do not have access to this capability.',
    };
  }

  return { allowed: true };
};
