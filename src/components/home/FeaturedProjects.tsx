import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Contours } from "@/components/ui/Contours";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getFeaturedProjects } from "@/data/projects";
import { cn, revealDelay } from "@/lib/utils";

export function FeaturedProjects({ className }: { className?: string }) {
  const featured = getFeaturedProjects();

  return (
    <section
      className={cn("section relative isolate overflow-clip", className)}
      aria-labelledby="featured-heading"
    >
      <Contours variant="b" />

      <div className="wrap">
        <SectionHeader
          id="featured-heading"
          title="Projects"
          meta="Things I've built"
          sub="Selected work · .NET & Laravel"
        />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <p className="max-w-xl text-base leading-7 text-ink-soft" data-reveal>
            Two systems that show how I work across database design, API
            development, and the interface that ties them together.
          </p>
          <Link
            href="/projects"
            className="cut-btn"
            data-reveal
            style={revealDelay(1)}
          >
            View all projects
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="projects-grid">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={index === 0}
              revealIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
