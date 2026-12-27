"use client"
import { Children, isValidElement, useState } from "react"
import type { ReactNode } from "react"
import ReactMarkdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"

import { Container } from "@/components/ui/container"
import AppLayout from "@/layouts/app-layout"
import type { Article } from "@/types/article"

type PageProps = {
  article: Article
}

function Show({ article }: PageProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [copyError, setCopyError] = useState(false)
  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(code)
      setCopyError(false)
      setTimeout(() => setCopiedCode(null), 2000)
    } catch {
      setCopyError(true)
      setTimeout(() => setCopyError(false), 2000)
    }
  }

  return (
    <Container>
      <header className="mb-8">
        <h1 className="mb-2 font-extrabold text-4xl text-gray-900 leading-tight dark:text-gray-100">
          {article.title}
        </h1>
        {article.topic && (
          <p className="mb-1 font-semibold text-indigo-600 text-sm uppercase tracking-wide">
            {article.topic.name}
          </p>
        )}
        <time dateTime={article.created_at} className="text-gray-500 text-xs dark:text-gray-400">
          {new Date(article.created_at).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </header>

      <article className="prose prose-indigo dark:prose-invert max-w-none break-words leading-relaxed">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkBreaks]}
          components={{
            code({ className, children, ...props }) {
              return (
                <code
                  {...props}
                  className={`${className ?? ""} rounded bg-gray-100 px-1 dark:bg-gray-800`}
                >
                  {children}
                </code>
              )
            },
            pre({ children, ...props }) {
              const codeElement = Children.toArray(children).find((child) => isValidElement(child))
              const codeProps =
                codeElement &&
                isValidElement<{
                  className?: string
                  children?: ReactNode
                }>(codeElement)
                  ? codeElement.props
                  : null
              const code = Children.toArray(codeProps?.children).join("").replace(/\n$/, "")

              if (!codeProps) {
                return <pre {...props}>{children}</pre>
              }

              return (
                <div className="group relative my-6">
                  <button
                    onClick={() => handleCopy(code)}
                    className="absolute top-2 right-2 z-10 rounded bg-gray-700 px-2 py-1 text-gray-100 text-xs opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100"
                    aria-label="Copy code"
                    type="button"
                  >
                    {copiedCode === code ? "Copied" : copyError ? "Copy failed" : "Copy"}
                  </button>
                  <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-gray-100">
                    <code className={codeProps.className}>{code}</code>
                  </pre>
                </div>
              )
            },
          }}
        >
          {article.content}
        </ReactMarkdown>
      </article>
    </Container>
  )
}

export default Show

Show.layout = (page: any) => <AppLayout>{page}</AppLayout>
