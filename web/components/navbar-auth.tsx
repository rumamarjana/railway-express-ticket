"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

import { authClient } from "@/lib/auth-client"
import UserAvatar from "@/components/user-avatar"

type SessionUser = {
  name?: string | null
  email?: string | null
  image?: string | null
  role?: string
}

const styles = `
.na-user { display: inline-flex; align-items: center; gap: 9px; min-width: 0; }
.na-name { display: block; max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 550; }
.na-link { font-size: 13px; font-weight: 550; }
.na-signout { padding: 6px 0; border: 0; border-radius: 0; background: transparent; color: inherit; font: inherit; font-size: 13px; font-weight: 550; cursor: pointer; }
.na-signout:hover { color: var(--tl-amber); }
@media (max-width: 520px) {
  .na-name { display: none; }
  .na-signout { font-size: 12px; }
}
`

export default function NavbarAuth() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()

  if (isPending) return null

  const user = session?.user as SessionUser | undefined

  async function handleSignOut() {
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <>
      <style>{styles}</style>
      {user ? (
        <>
          <span className="na-user" title={user.email ?? undefined}>
            <UserAvatar image={user.image} name={user.name ?? user.email} />
            <span className="na-name">{user.name ?? user.email}</span>
          </span>
          <Link className="na-link" href="/dashboard">Dashboard</Link>
          <button className="na-signout" type="button" onClick={handleSignOut}>Sign out</button>
        </>
      ) : (
        <>
          <Link href="/signin">Sign In</Link>
          <Link href="/signup">Create account</Link>
        </>
      )}
    </>
  )
}
