import type { ReactNode } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

interface PageProps {
  title: string
  actions?: ReactNode
  children?: ReactNode
  className?: string
}

export default function Page({ title, actions, children, className }: PageProps) {
  return (
    <div className={cn("flex flex-1 flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          </div>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <div className="border-b-1"></div>

      <div className="flex-1">{children}</div>
    </div>
  )
}