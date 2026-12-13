import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "@/app/hooks"
import { roleHome } from "./RequireAuth"

export default function GuestOnly() {
  const { user, status } = useAppSelector((s) => s.auth)
  if (status === "loading") return null
  if (user) return <Navigate to={roleHome(user.role)} replace />
  return <Outlet />
}