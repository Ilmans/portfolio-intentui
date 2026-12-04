import PaginationDataLazy from "@/components/pagination-data-lazy";
import { useLoadInitialLazyData } from "@/hooks/use-load-initial-lazydata";
import { ArticleProps } from "@/types/article";
import SkeletonArticles from "./partials/skeleton-article";
import PaginationData from "@/components/pagination-data";

function ArticleList({ articles }: ArticleProps) {
  const { loadingData, onChangePage } = useLoadInitialLazyData(
    articles,
    "articles"
  );

  return (
    <div>
      {loadingData && <SkeletonArticles />}
      {articles && (
        <>
          <ul className="divide-y divide-border/70">
            {articles.data
              ?.filter((article) => article.status === "published")
              .map((article) => (
                <li key={article.id} className="py-5 first:pt-0 last:pb-0 sm:py-6">
                  <a href={`/articles/${article.slug}`} className="group block">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-fg">
                      <span className="font-medium text-muted-fg">
                        {article.topic?.name || "Tanpa Topik"}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.created_at}>
                        {new Date(article.created_at).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </time>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-fg sm:text-xl">
                      {article.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-fg">
                      {article.teaser}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-muted-fg transition-colors group-hover:text-fg">
                      Baca artikel <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </>
      )}

      {articles && (
        <PaginationData
          links={articles.links}
          prevPageUrl={articles.prev_page_url}
          nextPageUrl={articles.next_page_url}
        />
      )}
    </div>
  );
}

export default ArticleList;
