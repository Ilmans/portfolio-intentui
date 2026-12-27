"use client"
import PaginationData from "@/components/pagination-data"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/ui/container"
import { Menu } from "@/components/ui/menu"
import { Table } from "@/components/ui/table"
import type { BookProps } from "@/types/book" // pastikan ada tipe BookProps
import { router } from "@inertiajs/react"
import { IconDotsVertical } from "@intentui/icons"

export function BookTable({ books }: BookProps) {
  return (
    <>
      <Table aria-label="Books">
        <Table.Header>
          <Table.Column>#</Table.Column>
          <Table.Column>Image</Table.Column>
          <Table.Column isRowHeader>Title</Table.Column>
          <Table.Column>Pages</Table.Column>
          <Table.Column>Status</Table.Column>
          <Table.Column>URL</Table.Column>
          <Table.Column>Created At</Table.Column>
          <Table.Column />
        </Table.Header>
        <Table.Body items={books.data}>
          {(item) => (
            <Table.Row id={item.id}>
              <Table.Cell>{item.id}</Table.Cell>
              <Table.Cell>
                {item.cover_url ? (
                  <img
                    src={`/storage/${item.cover_url}`}
                    alt={item.title}
                    className="h-12 w-12 rounded object-cover"
                  />
                ) : (
                  <span>No Image</span>
                )}
              </Table.Cell>
              <Table.Cell>{item.title}</Table.Cell>
              <Table.Cell>{item.pages}</Table.Cell>
              <Table.Cell>
                <Badge intent={item.status === "draft" ? "secondary" : "primary"}>
                  {item.status}
                </Badge>
              </Table.Cell>
              <Table.Cell>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    Link
                  </a>
                ) : (
                  <span className="text-muted-fg">—</span>
                )}
              </Table.Cell>
              <Table.Cell>{new Date(item.created_at).toLocaleString()}</Table.Cell>
              <Table.Cell>
                <div className="flex justify-end">
                  <Menu>
                    <Menu.Trigger
                      aria-label={`Actions for ${item.title}`}
                      className="size-8 rounded-md hover:bg-secondary"
                      type="button"
                    >
                      <IconDotsVertical />
                    </Menu.Trigger>
                    <Menu.Content
                      aria-label={`Actions for ${item.title}`}
                      placement="bottom end"
                      shouldFlip
                    >
                      <Menu.Item href={route("books.edit", { book: item.id })}>Edit</Menu.Item>
                      <Menu.Separator />
                      <Menu.Item
                        onAction={() => {
                          if (window.confirm("Are you sure you want to delete this item?")) {
                            router.delete(route("books.destroy", item.id))
                          }
                        }}
                        isDanger={true}
                      >
                        Delete
                      </Menu.Item>
                    </Menu.Content>
                  </Menu>
                </div>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>

      <Container className="mt-8">
        <PaginationData
          links={books.links}
          nextPageUrl={books.next_page_url}
          prevPageUrl={books.prev_page_url}
        />
      </Container>
    </>
  )
}
