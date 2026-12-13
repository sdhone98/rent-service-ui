import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "@/app/hooks"
import type { Role } from "@/types/auth"

export const roleHome = (role: Role) => (role === "owner" ? "/owner" : "/tenant")

export default function RequireAuth({ allowedRoles }: { allowedRoles: Role[] }) {
  const { user, status } = useAppSelector((s) => s.auth)

  if (status === "loading") return <div className="p-8">Loading…</div>
  if (!user) return <Navigate to="/" replace />                       // not logged in → home
  if (!allowedRoles.includes(user.role))
    return <Navigate to={roleHome(user.role)} replace />              // wrong persona → own dashboard

  return <Outlet />
}