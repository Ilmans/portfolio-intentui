import { AdminFormPage } from "@/components/admin-form-page"
import DashboardLayout from "@/layouts/dashboard-layout"
import { Head } from "@inertiajs/react"
import BookForm from "./partials/book-form"

function create() {
  return (
    <div>
      <Head title="Add Book" />
      <AdminFormPage title="Add a book" description="Add a book to your portfolio.">
        <BookForm book={null} />
      </AdminFormPage>
    </div>
  )
}

export default create
create.layout = (page: any) => <DashboardLayout children={page} />
