import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { BookProps } from "@/types/book"
import { Head, router } from "@inertiajs/react"
import { BookTable } from "./partials/book-table"

function BooksPage({ books }: BookProps) {
  return (
    <>
      <Head title="Books" />
      <Container className="flex flex-wrap items-end justify-between gap-4 pt-6 pb-4">
        <div>
          <p className="font-semibold text-muted-fg text-xs uppercase tracking-wider">Content</p>
          <h1 className="mt-1 font-semibold text-2xl tracking-tight">Books</h1>
          <p className="mt-1 text-muted-fg text-sm">
            Keep your book list and cover images up to date.
          </p>
        </div>
        <Button
          onClick={() => {
            router.visit(route("books.create"))
          }}
          size="small"
          intent="secondary"
        >
          Add book
        </Button>
      </Container>

      <Container className="pb-8">
        <BookTable books={books} />
      </Container>
    </>
  )
}

BooksPage.layout = (page: any) => <DashboardLayout children={page} />

export default BooksPage
