import type { ReactNode } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

import { cn } from "@/lib/utils"

interface PageProps {
  title: string
  actions?: ReactNode
  children?: ReactNode
  className?: string
}

export default function Page({ title, actions, children, className }: PageProps) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col gap-3", className)}>
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <SidebarTrigger />
          <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">{title}</h1>
        </div>
        {actions && <div className="ml-auto flex items-center">{actions}</div>}
      </div>
      <Separator />
      <div className="flex-1">{children}</div>
    </div>
  )
}