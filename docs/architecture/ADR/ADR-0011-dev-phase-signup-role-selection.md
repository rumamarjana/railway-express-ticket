# ADR-0011: Development-phase self-assigned role at signup

**Status:** Accepted  
**Date:** 2026-12-12  
**Supersedes (development phase only):** ADR-0005 "no client-side role authority"; PERM-002 / AC-UC-001-01 signup-role rule in SRS v2

## Context

The product owner wants to exercise all three role dashboards during the current development phase. The approved design assigns `PASSENGER` at registration and grants staff roles only through Admin user management (UC-013). The owner has explicitly decided to temporarily allow a signup visitor to pick their own role.

## Decision

For this development phase only:

- The public signup form offers `PASSENGER`, `OPERATOR`, and `ADMIN` cards.
- The selected **uppercase** role is submitted with registration, validated against `USER_ROLES`, and persisted on the MongoDB `user` collection by Better Auth.
- The default remains `PASSENGER` when no role is submitted.
- After signup and after sign-in, the role from the verified session selects the landing route: `/dashboard/passenger`, `/dashboard/operator`, or `/dashboard/admin`.
- Role changes through Better Auth's profile endpoint remain forbidden; role evaluation on every other surface still derives from the server session.

## Consequences

**Positive**

- All three role dashboards can be exercised without first provisioning staff accounts.

**Negative / risk**

- **Any anonymous visitor can register as `ADMIN`.** This grants full dashboard and API access and defeats the approved permission matrix. This decision is **development-only**.
- It diverges from SRS v2 PERM-002 / AC-UC-001-01 and from ADR-0005. Those documents remain the production baseline.

**Reversal condition (required before any production deployment)**

Restore `input: false` on `user.additionalFields.role`, remove the signup role payload, and assign staff roles only through the Admin-guarded user-management flow. Track this as a release-blocking item.
