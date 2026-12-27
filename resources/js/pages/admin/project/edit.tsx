import { AdminFormPage } from "@/components/admin-form-page"
import DashboardLayout from "@/layouts/dashboard-layout"
import { Head } from "@inertiajs/react"

import type { Project } from "@/types/project"
import ProjectForm from "./partials/project-form"
interface ProjectFormProps {
  project: Project | null
}

function create({ project }: ProjectFormProps) {
  return (
    <div>
      <Head title="Edit Project" />
      <AdminFormPage
        title="Edit a project"
        description="Update this project's details and cover."
      >
        <ProjectForm project={project} />
      </AdminFormPage>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
