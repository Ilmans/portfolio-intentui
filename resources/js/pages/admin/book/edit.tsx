import { AdminFormPage } from "@/components/admin-form-page"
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
      <AdminFormPage title="Edit a book" description="Update this book's details and cover.">
        <BookForm book={book} />
      </AdminFormPage>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
