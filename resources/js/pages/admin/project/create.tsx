import { CardHeader } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import { Head } from "@inertiajs/react"

import ProjectForm from "./partials/project-form"

function create() {
  return (
    <div>
      <Head title="Create Project" />
      <Container className="py-6">
        <CardHeader title="Create a project" description="Add a project to your portfolio." />
      </Container>
      <Container className="lg:w-2xl">
        <ProjectForm project={null} />
      </Container>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
