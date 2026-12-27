import { AdminFormPage } from "@/components/admin-form-page"
import DashboardLayout from "@/layouts/dashboard-layout"
import { Head } from "@inertiajs/react"

import ProjectForm from "./partials/project-form"

function create() {
  return (
    <div>
      <Head title="Create Project" />
      <AdminFormPage title="Create a project" description="Add a project to your portfolio.">
        <ProjectForm project={null} />
      </AdminFormPage>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
