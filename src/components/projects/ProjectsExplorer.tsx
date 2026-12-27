"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectCardData, ProjectCategory } from "@/types/project";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

type ProjectFilter = "All projects" | ProjectCategory;

export function ProjectsExplorer({ projects }: { projects: ProjectCardData[] }) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All projects");

  const categories: ProjectFilter[] = [
    "All projects",
    ...Array.from(new Set(projects.map((project) => project.category))),
  ];

  const filtered =
    activeFilter === "All projects"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const countFor = (filter: ProjectFilter) =>
    filter === "All projects"
      ? projects.length
      : projects.filter((project) => project.category === filter).length;

  return (
    <div>
      <div
        className="flex flex-col gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end sm:justify-between"
        data-reveal
      >
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(category)}
                className={cn("filter-pill", isActive && "is-active")}
              >
                {category}
                <span className="filter-count">{countFor(category)}</span>
              </button>
            );
          })}
        </div>

        <p
          className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft sm:text-right"
          role="status"
          aria-live="polite"
        >
          Showing {filtered.length} of {projects.length} projects.
        </p>
      </div>

      <motion.div layout className="projects-grid mt-10 lg:mt-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="h-full"
            >
              <ProjectCard project={project} revealIndex={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
