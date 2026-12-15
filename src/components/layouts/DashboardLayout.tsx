import type { ReactNode } from "react"
import { Outlet } from "react-router-dom"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import SessionManager from "../common/SessionManager"

export default function DashboardLayout({ sidebar }: { sidebar: ReactNode }) {
  return (
    <SidebarProvider>
      <SessionManager/>
      {sidebar}
      <SidebarInset>
        <main className="flex flex-1 flex-col p-4 md:p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}