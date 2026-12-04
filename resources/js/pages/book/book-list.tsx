import PaginationData from "@/components/pagination-data";
import { useLoadInitialLazyData } from "@/hooks/use-load-initial-lazydata";
import { BookProps } from "@/types/book";
import React from "react";
import ProjectSkeleton from "../project/partials/project-skeleton";

function BookList({ books }: BookProps) {
  const { loadingData, onChangePage } = useLoadInitialLazyData(books, "books");

  return (
    <div>
      {loadingData && <ProjectSkeleton />}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {books &&
          books.data.map((book) => (
            <div
              key={book.id}
              className={`group relative overflow-hidden rounded-2xl border border-border/70 bg-bg/75 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                book.status === "progress"
                  ? "pointer-events-none opacity-60"
                  : ""
              }`}
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-secondary">
                <img
                  src={`/storage/${book.cover_url}`}
                  alt={book.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span
                  className={`absolute left-2 top-2 rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide backdrop-blur ${
                    book.status === "published"
                      ? "bg-emerald-500/90 text-white"
                      : book.status === "draft"
                        ? "bg-amber-400/90 text-amber-950"
                        : "bg-gray-900/80 text-white"
                  }`}
                >
                  {book.status === "progress" ? "In progress" : book.status}
                </span>
              </div>
              <div className="space-y-2 p-3 sm:p-4">
                <h2 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5">
                  {book.title}
                </h2>
                <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2 text-xs text-muted-fg">
                  <span>{book.pages} halaman</span>
                  {book.url && (
                    <a
                      href={book.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Baca ${book.title}`}
                      className="font-medium text-muted-fg transition-colors hover:text-fg hover:underline"
                    >
                      Baca <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <time dateTime={book.created_at} className="block text-[11px] text-muted-fg">
                  {new Date(book.created_at).toLocaleDateString("id-ID", {
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>
            </div>
          ))}
      </div>

      {books && (
        <PaginationData
          links={books.links}
          prevPageUrl={books.prev_page_url}
          nextPageUrl={books.next_page_url}
        />
      )}
    </div>
  );
}

export default BookList;
