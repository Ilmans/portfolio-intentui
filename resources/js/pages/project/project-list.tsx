import PaginationData from "@/components/pagination-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useLoadInitialLazyData } from "@/hooks/use-load-initial-lazydata";
import { ProjectProps } from "@/types/project";
import React from "react";
import ProjectSkeleton from "./partials/project-skeleton";

function ProjectList({ projects }: ProjectProps) {
  const { loadingData } = useLoadInitialLazyData(projects, "projects");

  return (
    <div>
      {loadingData && <ProjectSkeleton />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects && (
          <>
            {projects.data
              .filter((project) => project.status === "publish")
              .map((project) => (
                <Card
                  key={project.id}
                  className="group overflow-hidden rounded-2xl border border-border/70 bg-bg/70 p-0 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
                >
                  <CardHeader className="p-0">
                    <img
                      loading="lazy"
                      src={`/storage/${project.cover_url}`}
                      alt={project.name}
                      className="h-32 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col p-3">
                    <div className="flex-1 space-y-1.5">
                      <h2 className="text-sm font-semibold tracking-tight">
                        {project.name}
                      </h2>
                      <p className="line-clamp-2 text-xs leading-5 text-muted-fg">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {project.tech_stack.split(",").map((tech, index) => (
                          <Badge
                            key={`${project.id}-${tech.trim()}-${index}`}
                            shape="square"
                            className="mb-1 text-xs text-muted-fg"
                          >
                            {tech.trim()}
                          </Badge>
                        ))}
                      </div>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Lihat ${project.name}`}
                          className="shrink-0 rounded-full border border-border/70 px-3 py-1.5 text-xs font-semibold text-muted-fg transition hover:border-muted-fg/50 hover:bg-secondary/60 hover:text-fg"
                        >
                          Lihat <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </>
        )}
      </div>
      {projects && (
        <PaginationData
          links={projects.links}
          prevPageUrl={projects.prev_page_url}
          nextPageUrl={projects.next_page_url}
        />
      )}
    </div>
  );
}

export default ProjectList;
