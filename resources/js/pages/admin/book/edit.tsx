import { CardHeader } from "@/components/ui/card"
import { Container } from "@/components/ui/container"
import DashboardLayout from "@/layouts/dashboard-layout"
import type { Book } from "@/types/book"
import { Head } from "@inertiajs/react"
import BookForm from "./partials/book-form"
interface BookFormPage {
  book: Book | null
}

function create({ book }: BookFormPage) {
  return (
    <div>
      <Head title="Edit Book" />
      <Container className="py-6">
        <CardHeader title="Edit a book" description="Update this book's details and cover." />
      </Container>
      <Container className="lg:w-2xl">
        <BookForm book={book} />
      </Container>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
