import { useEffect, type ReactNode } from "react"
import { Outlet } from "react-router-dom"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import SessionManager from "../common/SessionManager"
import { useAppDispatch } from "@/app/hooks"
import { fetchMasterData } from "@/features/common/masterDataSlice"

export default function DashboardLayout({ sidebar }: { sidebar: ReactNode }) {

  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchMasterData())   // no-op if already loaded
  }, [dispatch])
  
  return (
    <SidebarProvider>
      <SessionManager />
      {sidebar}
      <SidebarInset>
        <main className="flex flex-1 flex-col p-4 md:p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}