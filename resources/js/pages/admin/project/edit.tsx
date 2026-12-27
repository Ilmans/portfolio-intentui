import { Card, CardHeader } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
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
      <Container className="py-6">
        <CardHeader title="Edit a project" description="Update this project's details and cover." />
      </Container>
      <Container className="lg:w-2xl">
        <Card className="bg-bg">
          <Card.Content className="py-5">
            <ProjectForm project={project} />
          </Card.Content>
        </Card>
      </Container>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
