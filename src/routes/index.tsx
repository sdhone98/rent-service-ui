import "tailwindcss";
import { createBrowserRouter, Navigate } from "react-router-dom"
import RequireAuth from "./RequireAuth"
import GuestOnly from "./GuestOnly"
import LoginPage from "@/features/auth/LoginPage"
import OwnerDashboard from "@/pages/owner/Dashboard"
import TenantDashboard from "@/pages/tenant/Dashboard"
import Home from "@/pages/Home";

export const router = createBrowserRouter([
  { path: "/", element: <Home /> },

  { element: <GuestOnly />, children: [{ path: "/login", element: <LoginPage /> }] },

  {
    element: <RequireAuth allowedRoles={["owner"]} />,
    children: [
      { path: "/owner", element: <OwnerDashboard /> },
      // { path: "/owner/properties", ... }
    ],
  },
  {
    element: <RequireAuth allowedRoles={["tenant"]} />,
    children: [
      { path: "/tenant", element: <TenantDashboard /> },
      // { path: "/tenant/payments", ... }
    ],
  },

  { path: "*", element: <Navigate to="/" replace /> },   // unknown URL → home
])