import { CardHeader } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { Article, Topic } from "@/types/article"
import { Head } from "@inertiajs/react"
import ArticleForm from "./partials/article-form"

interface CreatePageProps {
  topics: Topic[]
  article: Article
}
function edit({ topics, article }: CreatePageProps) {
  return (
    <div>
      <Head title="Edit article" />
      <Container className="py-6">
        <CardHeader
          title="Edit an article"
          description="Update this article's content and publishing status."
        />
      </Container>
      <Container className="lg:w-2xl">
        <ArticleForm article={article} topics={topics} />
      </Container>
    </div>
  )
}

export default edit
edit.layout = (page: any) => <DashboardLayout children={page} />
