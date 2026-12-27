import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Contours } from "@/components/ui/Contours";
import {
  getNextProject,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return createPageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

function SectionTitle({
  index,
  id,
  children,
}: {
  index: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="detail-section-title" data-reveal="wipe">
      <span className="hud-label" data-reveal>
        {index}
      </span>
      <h2 id={id} className="cond">
        {children}
      </h2>
    </div>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  return (
    <main id="main-content">
      <section className="relative isolate overflow-clip bg-paper">
        <Contours variant="a" />

        <div className="wrap relative pb-12 pt-[104px] sm:pt-32 lg:pb-16 lg:pt-40">
          <Link href="/projects" className="back-link">
            <ArrowLeft aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <p className="hud-label">{project.category} · Case study</p>
              <h1 className="cond project-hero-title mt-4">
                {project.title}
              </h1>
            </div>

            <p className="max-w-xl text-base leading-7 text-ink-soft sm:text-[17px] sm:leading-8 lg:col-span-4 lg:justify-self-end">
              {project.description}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-6 border-t border-rule pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <ul aria-label="Technology stack" className="tags">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cut-btn is-solid"
                >
                  <GithubIcon aria-hidden="true" />
                  View GitHub repository
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <p className="project-note">
                  Repository link available on request.
                </p>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cut-btn"
                >
                  Open live demo
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <p className="project-note">
                  Live demo is not publicly available for this project.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-4">
        <div className="wrap">
          <div className="project-cover" data-reveal>
            <Image
              src={project.thumbnail}
              alt={`${project.title} cover`}
              width={1600}
              height={1000}
              priority
              sizes="(min-width: 1360px) 1280px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
              className="project-cover-img"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <aside className="order-2 lg:order-1 lg:col-span-4">
            <div
              className="hud project-aside p-6 lg:sticky lg:top-28"
              data-reveal
            >
              <p className="hud-label">At a glance</p>

              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="hud-sub">Role</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-ink">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="hud-sub">Category</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-ink">
                    {project.category}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-rule pt-5">
                <p className="hud-label">Stack</p>
                <ul className="tags mt-3">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-rule pt-5">
                <p className="text-sm leading-6 text-ink-soft">
                  Have a similar problem to solve?
                </p>
                <Link href="/contact" className="text-link mt-2">
                  <span>Talk to me about it</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="space-y-14 lg:space-y-16">
              <section aria-labelledby="overview-heading">
                <SectionTitle index="01 / Overview" id="overview-heading">
                  Project overview
                </SectionTitle>
                <p
                  className="mt-5 text-base leading-8 text-ink-soft sm:text-[17px]"
                  data-reveal
                >
                  {project.overview}
                </p>
              </section>

              <section aria-labelledby="problem-heading">
                <SectionTitle index="02 / Problem" id="problem-heading">
                  Problem statement
                </SectionTitle>
                <p
                  className="detail-card mt-5 text-base leading-8 text-ink sm:text-[17px]"
                  data-reveal
                >
                  {project.problemStatement}
                </p>
              </section>

              <section aria-labelledby="objectives-heading">
                <SectionTitle index="03 / Objectives" id="objectives-heading">
                  Project objectives
                </SectionTitle>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.objectives.map((objective, index) => (
                    <li
                      key={objective}
                      className="hud detail-item flex gap-3"
                      data-reveal
                      style={revealDelay(index % 4)}
                    >
                      <span className="hud-label pt-0.5">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15px] leading-7 text-ink">
                        {objective}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="features-heading">
                <SectionTitle index="04 / Features" id="features-heading">
                  Main features
                </SectionTitle>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.features.map((feature, index) => (
                    <article
                      key={feature.title}
                      className="hud feature-card"
                      data-reveal
                      style={revealDelay(index % 4)}
                    >
                      <span className="icon-chip" aria-hidden="true">
                        <Check />
                      </span>
                      <h3 className="mt-4 text-base font-semibold tracking-[-0.01em] text-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">
                        {feature.description}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              <section aria-labelledby="stack-heading">
                <SectionTitle index="05 / Stack" id="stack-heading">
                  Technology stack
                </SectionTitle>
                <ul className="detail-card tags mt-5" data-reveal>
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="responsibilities-heading">
                <SectionTitle
                  index="06 / Role"
                  id="responsibilities-heading"
                >
                  Responsibilities
                </SectionTitle>
                <ul className="detail-card mt-5 space-y-4" data-reveal>
                  {project.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 h-[18px] w-[18px] shrink-0 text-teal"
                      />
                      <span className="text-[15px] leading-7 text-ink">
                        {responsibility}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="implementation-heading">
                <SectionTitle
                  index="07 / Implementation"
                  id="implementation-heading"
                >
                  Technical implementation
                </SectionTitle>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.technicalImplementation.map((item, index) => (
                    <article
                      key={item.title}
                      className="hud feature-card"
                      data-reveal
                      style={revealDelay(index % 4)}
                    >
                      <span className="hud-label">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-base font-semibold tracking-[-0.01em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              <section aria-labelledby="screenshots-heading">
                <SectionTitle
                  index="08 / Screens"
                  id="screenshots-heading"
                >
                  Application screenshots
                </SectionTitle>
                <div className="mt-5 space-y-5">
                  {project.screenshots.map((screenshot, index) => (
                    <figure
                      key={screenshot.src}
                      className="shot-frame"
                      data-reveal
                      style={revealDelay(index % 4)}
                    >
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        width={1440}
                        height={900}
                        sizes="(min-width: 1024px) 780px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
                        className="shot-img"
                      />
                      <figcaption className="shot-label">
                        {screenshot.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              <section aria-labelledby="challenges-heading">
                <SectionTitle
                  index="09 / Challenges"
                  id="challenges-heading"
                >
                  Challenges and solutions
                </SectionTitle>
                <div className="mt-5 space-y-4">
                  {project.challenges.map((item, index) => (
                    <article
                      key={item.challenge}
                      className="detail-card"
                      data-reveal
                      style={revealDelay(index % 4)}
                    >
                      <p className="hud-label">Challenge</p>
                      <p className="mt-2 text-[15px] font-medium leading-7 text-ink">
                        {item.challenge}
                      </p>
                      <div className="mt-4 border-t border-rule pt-4">
                        <p className="hud-label">Solution</p>
                        <p className="mt-2 text-[15px] leading-7 text-ink-soft">
                          {item.solution}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section aria-labelledby="links-heading">
                <SectionTitle index="10 / Links" id="links-heading">
                  Repository and live demo
                </SectionTitle>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <article
                    className="hud feature-card flex flex-col"
                    data-reveal
                  >
                    <span className="icon-chip" aria-hidden="true">
                      <GithubIcon />
                    </span>
                    <h3 className="cond mt-5 text-[1.7rem]">
                      GitHub repository
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">
                      Explore the source code and commit history for{" "}
                      {project.title}.
                    </p>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cut-btn is-solid mt-5 w-full"
                      >
                        View on GitHub
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href="/contact" className="cut-btn mt-5 w-full">
                        Request repository access
                      </Link>
                    )}
                  </article>

                  <article
                    className="hud feature-card flex flex-col"
                    data-reveal
                    style={revealDelay(1)}
                  >
                    <span className="icon-chip" aria-hidden="true">
                      <ExternalLink />
                    </span>
                    <h3 className="cond mt-5 text-[1.7rem]">Live demo</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">
                      {project.demoUrl
                        ? `Open the deployed ${project.title} application and try it directly.`
                        : "A public demo is not available right now. Ask me for a walkthrough of the application instead."}
                    </p>
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cut-btn is-solid mt-5 w-full"
                      >
                        Open live demo
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={`mailto:${profile.email}?subject=${encodeURIComponent(
                          `Walkthrough request: ${project.title}`,
                        )}`}
                        className="cut-btn mt-5 w-full"
                      >
                        Ask for a walkthrough
                      </a>
                    )}
                  </article>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-20 lg:pb-28">
        <div className="wrap">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="tone-ink next-card group relative isolate block overflow-clip p-7 sm:p-10"
            data-reveal
          >
            <Contours variant="c" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="hud-label">Next project</p>
                <h2 className="cond mt-3 text-[clamp(2.3rem,4.6vw,4.4rem)]">
                  {nextProject.title}
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-fog">
                  {nextProject.description}
                </p>
              </div>
              <span className="next-arrow" aria-hidden="true">
                <ArrowRight />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
