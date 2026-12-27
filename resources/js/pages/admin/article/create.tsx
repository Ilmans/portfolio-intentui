import { AdminFormPage } from "@/components/admin-form-page"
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
      <AdminFormPage title="Create an article" description="Write an article for your portfolio.">
        <ArticleForm article={null} topics={topics} />
      </AdminFormPage>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
