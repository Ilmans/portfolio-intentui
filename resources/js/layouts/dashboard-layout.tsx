import { Flash } from "@/components/flash"
import type { PropsWithChildren } from "react"
import { DashboardNavbar } from "./dashboard-navbar"

export default function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen">
      <Flash />
      <DashboardNavbar />
      <main className="mx-auto w-full max-w-7xl">{children}</main>
    </div>
  )
}
