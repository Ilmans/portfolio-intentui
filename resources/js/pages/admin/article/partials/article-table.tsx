"use client"
import PaginationData from "@/components/pagination-data"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/ui/container"
import { Menu } from "@/components/ui/menu"
import { Table } from "@/components/ui/table"
import type { ArticleProps } from "@/types/article"
import { router } from "@inertiajs/react"
import { IconDotsVertical } from "@intentui/icons"

export function ArticleTable({ articles }: ArticleProps) {
  return (
    <>
      <Table aria-label="Products">
        <Table.Header>
          <Table.Column>#</Table.Column>
          <Table.Column isRowHeader>Title</Table.Column>
          <Table.Column>Topic</Table.Column>
          <Table.Column>Status</Table.Column>
          <Table.Column>Created At</Table.Column>
          <Table.Column />
        </Table.Header>
        <Table.Body items={articles.data}>
          {(item) => (
            <Table.Row id={item.id}>
              <Table.Cell>{item.id}</Table.Cell>
              <Table.Cell>{item.title}</Table.Cell>
              <Table.Cell>{item.topic?.name}</Table.Cell>
              <Table.Cell>
                <Badge intent={item.status === "draft" ? "secondary" : "primary"}>
                  {item.status}
                </Badge>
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
                      <Menu.Item href={route("articles.edit", { article: item.id })}>
                        Edit
                      </Menu.Item>
                      <Menu.Separator />
                      <Menu.Item
                        onAction={() => {
                          if (window.confirm("Are you sure you want to delete this item?")) {
                            router.delete(route("articles.destroy", item.id))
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
          links={articles.links}
          nextPageUrl={articles.next_page_url}
          prevPageUrl={articles.prev_page_url}
        />
      </Container>
    </>
  )
}
