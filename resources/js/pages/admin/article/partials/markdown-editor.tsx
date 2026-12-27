import axios from "axios"
import { useRef, useState } from "react"
import ReactMarkdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  error?: string
}

const formattingActions = [
  { label: "Heading", before: "## ", after: "", placeholder: "Section heading" },
  { label: "Bold", before: "**", after: "**", placeholder: "bold text" },
  { label: "Italic", before: "*", after: "*", placeholder: "italic text" },
  { label: "Link", before: "[", after: "](https://)", placeholder: "link text" },
  { label: "Quote", before: "> ", after: "", placeholder: "Quoted text" },
  { label: "Inline code", before: "`", after: "`", placeholder: "code" },
  { label: "Code block", before: "```\n", after: "\n```", placeholder: "Paste code here" },
  { label: "List item", before: "- ", after: "", placeholder: "List item" },
]

export function MarkdownEditor({ value, onChange, error }: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const currentValue = useRef(value)
  currentValue.current = value

  const insertMarkdown = (before: string, after: string, placeholder: string) => {
    const textarea = textareaRef.current
    if (!textarea) {
      const nextValue = `${currentValue.current}${currentValue.current ? "\n\n" : ""}${before}${placeholder}${after}`
      currentValue.current = nextValue
      onChange(nextValue)
      return
    }

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = currentValue.current.slice(start, end) || placeholder
    const nextValue =
      currentValue.current.slice(0, start) +
      before +
      selectedText +
      after +
      currentValue.current.slice(end)
    currentValue.current = nextValue
    onChange(nextValue)

    requestAnimationFrame(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length)
    })
  }

  const uploadImage = async (file: File) => {
    setIsUploading(true)
    setUploadError(null)

    const data = new FormData()
    data.append("image", file)

    try {
      const response = await axios.post<{ url: string }>(route("articles.images.store"), data)
      const altText = file.name.replace(/[\[\]\\]/g, "")
      insertMarkdown(`![${altText}](`, ")", response.data.url)
    } catch (error) {
      const message = axios.isAxiosError<{ errors?: { image?: string[] } }>(error)
        ? (error.response?.data?.errors?.image?.[0] ?? error.message)
        : "Image upload failed. Please try again."
      setUploadError(message || "Image upload failed. Please try again.")
    } finally {
      setIsUploading(false)
      if (imageInputRef.current) imageInputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium text-sm">Article content</span>
        <div className="flex rounded-md border bg-secondary/30 p-1" aria-label="Editor mode">
          <button
            type="button"
            aria-pressed={activeTab === "write"}
            onClick={() => setActiveTab("write")}
            className={`rounded px-3 py-1 text-sm ${
              activeTab === "write" ? "bg-bg text-fg shadow-sm" : "text-muted-fg"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            aria-pressed={activeTab === "preview"}
            onClick={() => setActiveTab("preview")}
            className={`rounded px-3 py-1 text-sm ${
              activeTab === "preview" ? "bg-bg text-fg shadow-sm" : "text-muted-fg"
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      {activeTab === "write" ? (
        <div className="overflow-hidden rounded-md border bg-bg">
          <div className="flex flex-wrap items-center gap-1 border-b bg-secondary/20 p-2">
            {formattingActions.map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={() => insertMarkdown(action.before, action.after, action.placeholder)}
                className="rounded px-2 py-1.5 text-muted-fg text-xs hover:bg-secondary hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {action.label}
              </button>
            ))}
            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              aria-label="Select an article image"
              tabIndex={-1}
              className="sr-only"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                if (file) void uploadImage(file)
              }}
            />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => imageInputRef.current?.click()}
              className="rounded px-2 py-1.5 text-muted-fg text-xs hover:bg-secondary hover:text-fg disabled:cursor-wait disabled:opacity-50"
            >
              {isUploading ? "Uploading image..." : "Insert image"}
            </button>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(event) => {
              currentValue.current = event.currentTarget.value
              onChange(event.currentTarget.value)
            }}
            aria-label="Article content in Markdown"
            aria-invalid={!!error}
            aria-describedby={error ? "article-content-error" : undefined}
            placeholder="Write in Markdown. Use the toolbar for headings, links, quotes, code, and images."
            className="min-h-80 w-full resize-y bg-transparent px-3 py-3 font-mono text-sm leading-6 outline-none placeholder:text-muted-fg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
          />
        </div>
      ) : (
        <div className="min-h-80 rounded-md border bg-bg px-4 py-3">
          {value ? (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>{value}</ReactMarkdown>
            </div>
          ) : (
            <p className="text-muted-fg text-sm">
              Your formatted article preview will appear here.
            </p>
          )}
        </div>
      )}

      <p className="text-muted-fg text-xs">
        Markdown supported. Images upload to your portfolio and are inserted automatically.
      </p>
      {error && (
        <p id="article-content-error" className="text-danger text-sm" role="alert">
          {error}
        </p>
      )}
      {uploadError && (
        <p className="text-danger text-sm" role="alert">
          {uploadError}
        </p>
      )}
    </div>
  )
}
