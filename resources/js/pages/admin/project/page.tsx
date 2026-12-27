import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { Project } from "@/types/project"
import { Head, router } from "@inertiajs/react"
import { ProjectTable } from "./partials/projects-table"

interface ProjectsPageProps {
  projects: Project[]
}

function ProjectsPage({ projects }: ProjectsPageProps) {
  return (
    <>
      <Head title="Projects" />
      <Container className="flex flex-wrap items-end justify-between gap-4 pt-6 pb-4">
        <div>
          <p className="font-semibold text-muted-fg text-xs uppercase tracking-wider">Content</p>
          <h1 className="mt-1 font-semibold text-2xl tracking-tight">Projects</h1>
          <p className="mt-1 text-muted-fg text-sm">Manage the projects shown on your portfolio.</p>
        </div>
        <Button
          onClick={() => {
            router.visit(route("projects.create"))
          }}
          size="small"
          intent="secondary"
        >
          Add project
        </Button>
      </Container>

      <Container className="pb-8">
        <ProjectTable projects={projects} />
      </Container>
    </>
  )
}

ProjectsPage.layout = (page: any) => <DashboardLayout children={page} />

export default ProjectsPage
