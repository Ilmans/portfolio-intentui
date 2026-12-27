import { Card, CardHeader } from "@/components/ui/card"

interface AdminFormPageProps {
  title: string
  description: string
  children: React.ReactNode
}

export function AdminFormPage({ title, description, children }: AdminFormPageProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl md:w-2/3">
        <CardHeader className="px-0" title={title} description={description} />
        <Card className="mt-4 bg-bg">
          <Card.Content className="py-5">{children}</Card.Content>
        </Card>
      </div>
    </div>
  )
}
