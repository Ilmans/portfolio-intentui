import { AdminFormPage } from "@/components/admin-form-page"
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
      <AdminFormPage
        title="Edit an article"
        description="Update this article's content and publishing status."
      >
        <ArticleForm article={article} topics={topics} />
      </AdminFormPage>
    </div>
  )
}

export default edit
edit.layout = (page: any) => <DashboardLayout children={page} />
