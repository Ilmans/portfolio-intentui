import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { ArticleProps } from "@/types/article"
import { Head, router } from "@inertiajs/react"
import { ArticleTable } from "./partials/article-table"

function ArticlesPage({ articles }: ArticleProps) {
  return (
    <>
      <Head title="Articles" />
      <Container className="flex flex-wrap items-end justify-between gap-4 pt-6 pb-4">
        <div>
          <p className="font-semibold text-muted-fg text-xs uppercase tracking-wider">Content</p>
          <h1 className="mt-1 font-semibold text-2xl tracking-tight">Articles</h1>
          <p className="mt-1 text-muted-fg text-sm">
            Write and manage articles published on your portfolio.
          </p>
        </div>
        <Button
          onClick={() => {
            router.visit(route("articles.create"))
          }}
          size="small"
          intent="secondary"
        >
          New article
        </Button>
      </Container>

      <Container className="pb-8">
        <ArticleTable articles={articles} />
      </Container>
    </>
  )
}

ArticlesPage.layout = (page: any) => <DashboardLayout children={page} />

export default ArticlesPage
