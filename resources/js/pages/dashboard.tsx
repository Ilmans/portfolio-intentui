import { Avatar } from "@/components/ui/avatar"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { SharedData } from "@/types/shared"
import { Head } from "@inertiajs/react"
import { Link } from "@inertiajs/react"

interface DashboardProps extends SharedData {
  counts: {
    projects: number
    articles: number
    books: number
  }
}

const collections = [
  { label: "Projects", key: "projects", href: "/admin/projects" },
  { label: "Articles", key: "articles", href: "/admin/articles" },
  { label: "Books", key: "books", href: "/admin/books" },
] as const

export default function Dashboard({ auth, counts }: DashboardProps) {
  return (
    <>
      <Head title="Dashboard" />

      <Container className="py-6 sm:py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 font-semibold text-muted-fg text-xs uppercase tracking-wider">
              Site admin
            </p>
            <h1 className="font-semibold text-2xl tracking-tight">Dashboard</h1>
            <p className="mt-1 text-muted-fg text-sm">Manage your portfolio content and profile.</p>
          </div>
          <Link
            href="/settings/profile"
            className="flex items-center gap-3 rounded-lg border bg-bg px-3 py-2 text-sm transition hover:border-primary/50"
          >
            <Avatar
              src={auth.user.profile_photo_url ?? auth.user.gravatar}
              alt={auth.user.name}
              className="size-10 *:size-10"
            />
            <span>
              <span className="block font-medium">{auth.user.name}</span>
              <span className="block text-muted-fg text-xs">Update profile photo</span>
            </span>
          </Link>
        </div>

        <section aria-label="Content overview" className="grid gap-3 sm:grid-cols-3">
          {collections.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="group rounded-lg border bg-bg p-4 transition hover:border-primary/50 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{item.label}</span>
                <span className="text-muted-fg text-sm transition group-hover:text-primary">
                  Manage
                </span>
              </div>
              <p className="mt-4 font-semibold text-3xl tabular-nums">{counts[item.key]}</p>
              <p className="mt-1 text-muted-fg text-xs">
                {counts[item.key] === 1 ? "item" : "items"}
              </p>
            </Link>
          ))}
        </section>
      </Container>
    </>
  )
}

Dashboard.layout = (page: any) => <DashboardLayout children={page} />
