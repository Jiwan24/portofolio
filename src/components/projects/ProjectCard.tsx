import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCardData } from "@/types/project";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { revealDelay } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectCardData;
  priority?: boolean;
  revealIndex?: number;
}

export function ProjectCard({
  project,
  priority = false,
  revealIndex = 0,
}: ProjectCardProps) {
  const detailsHref = `/projects/${project.slug}`;

  return (
    <article
      className="project group flex h-full flex-col"
      data-reveal
      style={revealDelay(revealIndex % 2)}
    >
      <Link
        href={detailsHref}
        aria-label={`View details for ${project.title}`}
        className="project-media burn block"
      >
        <Image
          src={project.thumbnail}
          alt={`${project.title} cover`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, calc(100vw - 48px)"
          className="object-cover"
        />
      </Link>

      <div className="project-row flex flex-1 flex-col">
        <p className="card-meta">{project.category} · Case study</p>

        <h3 className="cond project-title">
          <Link href={detailsHref}>{project.title}</Link>
        </h3>

        <p className="project-desc">{project.description}</p>

        <ul
          aria-label="Technologies"
          className="tags mt-5"
        >
          {project.technologies.slice(0, 5).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
          {project.technologies.length > 5 && (
            <li>+{project.technologies.length - 5}</li>
          )}
        </ul>

        <div className="project-actions">
          <Link href={detailsHref} className="cut-btn is-solid">
            Details
            <ArrowUpRight aria-hidden="true" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="cut-btn"
            >
              <GithubIcon aria-hidden="true" />
              GitHub
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cut-btn"
            >
              Live demo
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
