/**
 * Dashboard capabilities derived from the approved PERM-001..013 matrix in
 * docs/requirements/SRS.md. The role itself is always read from the
 * server-owned session; this module only decides which links may be shown.
 * The authoritative server copy is api/src/modules/identity/permissions.ts.
 */
export const ROLES = ["PASSENGER", "OPERATOR", "ADMIN"] as const

export type Role = (typeof ROLES)[number]

export const DASHBOARD_CAPABILITIES = {
  overview: ["PASSENGER", "OPERATOR", "ADMIN"],
  manageTrains: ["OPERATOR", "ADMIN"],
  viewAllBookings: ["OPERATOR", "ADMIN"],
  manageUsersRoles: ["ADMIN"],
} as const

export type DashboardCapability = keyof typeof DASHBOARD_CAPABILITIES

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value)
}

export function canAccess(role: Role, capability: DashboardCapability): boolean {
  return (DASHBOARD_CAPABILITIES[capability] as readonly string[]).includes(role)
}
