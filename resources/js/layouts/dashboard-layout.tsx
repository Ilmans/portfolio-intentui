import { Flash } from "@/components/flash"
import { useEffect, type PropsWithChildren } from "react"
import { useTheme } from "@/providers/theme-provider"
import { DashboardNavbar } from "./dashboard-navbar"

export default function DashboardLayout({ children }: PropsWithChildren) {
  const { setForcedTheme } = useTheme()

  useEffect(() => {
    setForcedTheme("light")
    return () => setForcedTheme(null)
  }, [setForcedTheme])

  return (
    <div className="min-h-screen">
      <Flash />
      <DashboardNavbar />
      <main className="mx-auto w-full max-w-7xl">{children}</main>
    </div>
  )
}
