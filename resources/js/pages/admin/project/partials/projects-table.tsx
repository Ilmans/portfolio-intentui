import { Badge } from "@/components/ui/badge"
import { Menu } from "@/components/ui/menu"
import type { Project } from "@/types/project"
import { router } from "@inertiajs/react"
import { IconDotsVertical } from "@intentui/icons"
import { useEffect, useState } from "react"

interface ProjectTableProps {
  projects: Project[]
}

export function ProjectTable({ projects }: ProjectTableProps) {
  const [orderedProjects, setOrderedProjects] = useState(projects)
  const [draggedProjectId, setDraggedProjectId] = useState<number | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    setOrderedProjects(projects)
  }, [projects])

  const saveOrder = (nextProjects: Project[]) => {
    setOrderedProjects(nextProjects)
    router.put(
      route("projects.reorder"),
      { project_ids: nextProjects.map((project) => project.id) },
      {
        preserveScroll: true,
        onStart: () => {
          setIsSaving(true)
          setSaveError(null)
        },
        onError: () => {
          setOrderedProjects(projects)
          setSaveError("Could not save the project order. Reload the page and try again.")
        },
        onFinish: () => setIsSaving(false),
      },
    )
  }

  const moveProject = (sourceId: number, targetId: number) => {
    if (sourceId === targetId || isSaving) return

    const nextProjects = [...orderedProjects]
    const sourceIndex = nextProjects.findIndex((project) => project.id === sourceId)
    const targetIndex = nextProjects.findIndex((project) => project.id === targetId)
    if (sourceIndex < 0 || targetIndex < 0) return

    const [movedProject] = nextProjects.splice(sourceIndex, 1)
    nextProjects.splice(targetIndex, 0, movedProject)
    saveOrder(nextProjects)
  }

  const moveBy = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= orderedProjects.length) return

    moveProject(orderedProjects[index].id, orderedProjects[targetIndex].id)
  }

  return (
    <section aria-label="Project order">
      <div className="mb-3 flex min-h-6 items-center justify-between gap-3 text-muted-fg text-sm">
        <p>Drag projects to set how they appear on your portfolio.</p>
        <p aria-live="polite">{isSaving ? "Saving order..." : ""}</p>
      </div>
      {saveError && (
        <p role="alert" className="mb-3 text-danger text-sm">
          {saveError}
        </p>
      )}

      {orderedProjects.length === 0 ? (
        <div className="rounded-lg border bg-bg px-5 py-10 text-center text-muted-fg text-sm">
          No projects yet. Add a project to get started.
        </div>
      ) : (
        <ol className="space-y-2">
          {orderedProjects.map((project, index) => (
            <li
              key={project.id}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault()
                const sourceId =
                  Number(event.dataTransfer.getData("text/plain")) || draggedProjectId
                if (sourceId !== null) moveProject(sourceId, project.id)
                setDraggedProjectId(null)
              }}
              className={`flex min-w-0 flex-wrap items-center gap-3 rounded-lg border bg-bg p-3 shadow-sm transition sm:gap-4 sm:p-4 ${
                draggedProjectId === project.id ? "opacity-50" : ""
              }`}
            >
              <button
                type="button"
                draggable={!isSaving}
                disabled={isSaving}
                aria-label={`Drag to reorder ${project.name}`}
                title="Drag to reorder"
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = "move"
                  event.dataTransfer.setData("text/plain", String(project.id))
                  setDraggedProjectId(project.id)
                }}
                onDragEnd={() => setDraggedProjectId(null)}
                className="cursor-grab rounded-md px-2 py-2 text-muted-fg hover:bg-secondary active:cursor-grabbing disabled:cursor-wait"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
                  <circle cx="5" cy="4" r="1" />
                  <circle cx="11" cy="4" r="1" />
                  <circle cx="5" cy="8" r="1" />
                  <circle cx="11" cy="8" r="1" />
                  <circle cx="5" cy="12" r="1" />
                  <circle cx="11" cy="12" r="1" />
                </svg>
              </button>

              <span className="w-6 text-center font-mono text-muted-fg text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>

              {project.cover_url ? (
                <img
                  src={`/storage/${project.cover_url}`}
                  alt=""
                  className="size-14 shrink-0 rounded-md border object-cover sm:size-16"
                />
              ) : (
                <div className="size-14 shrink-0 rounded-md border bg-secondary sm:size-16" />
              )}

              <div className="min-w-0 flex-1 basis-40">
                <h2 className="truncate font-medium">{project.name}</h2>
                <p className="mt-1 truncate text-muted-fg text-xs">{project.tech_stack}</p>
              </div>

              <Badge intent={project.status === "draft" ? "secondary" : "primary"}>
                {project.status}
              </Badge>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label={`Move ${project.name} up`}
                  disabled={isSaving || index === 0}
                  onClick={() => moveBy(index, -1)}
                  className="rounded-md px-2 py-1.5 text-muted-fg text-sm hover:bg-secondary disabled:opacity-40"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="size-4 fill-none stroke-current"
                    strokeWidth="1.5"
                  >
                    <path d="m5 6 3-3 3 3M8 3v10" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label={`Move ${project.name} down`}
                  disabled={isSaving || index === orderedProjects.length - 1}
                  onClick={() => moveBy(index, 1)}
                  className="rounded-md px-2 py-1.5 text-muted-fg text-sm hover:bg-secondary disabled:opacity-40"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="size-4 fill-none stroke-current"
                    strokeWidth="1.5"
                  >
                    <path d="m5 10 3 3 3-3M8 3v10" />
                  </svg>
                </button>
              </div>

              <Menu>
                <Menu.Trigger
                  aria-label={`Actions for ${project.name}`}
                  className="size-8 rounded-md hover:bg-secondary"
                  type="button"
                >
                  <IconDotsVertical />
                </Menu.Trigger>
                <Menu.Content
                  aria-label={`Actions for ${project.name}`}
                  placement="bottom end"
                  shouldFlip
                >
                  <Menu.Item href={route("projects.edit", { project: project.id })}>Edit</Menu.Item>
                  <Menu.Separator />
                  <Menu.Item
                    onAction={() => {
                      if (window.confirm(`Delete "${project.name}"?`)) {
                        router.delete(route("projects.destroy", project.id))
                      }
                    }}
                    isDanger
                  >
                    Delete
                  </Menu.Item>
                </Menu.Content>
              </Menu>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
