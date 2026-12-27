import { Card, CardHeader } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { Topic } from "@/types/article"
import { Head } from "@inertiajs/react"
import ArticleForm from "./partials/article-form"

interface CreatePageProps {
  topics: Topic[]
}
function create({ topics }: CreatePageProps) {
  return (
    <div>
      <Head title="Create Article" />
      <Container className="py-6">
        <CardHeader title="Create an article" description="Write an article for your portfolio." />
      </Container>
      <Container className="lg:w-2xl">
        <Card className="bg-bg">
          <Card.Content className="py-5">
            <ArticleForm article={null} topics={topics} />
          </Card.Content>
        </Card>
      </Container>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
