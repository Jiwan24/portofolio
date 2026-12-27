import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { Contours } from "@/components/ui/Contours";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { getProjectCards } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore projects by Rahmat Hidayat across ASP.NET Core, .NET Framework, and Laravel: management systems, inventory software, and an online catering platform.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description="Four applications across .NET and Laravel, each documented from the problem statement through the technical decisions behind it."
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section className="section relative isolate overflow-clip">
        <Contours variant="b" />

        <div className="wrap">
          <ProjectsExplorer projects={getProjectCards()} />

          <div
            className="tone-ink hud relative mt-16 grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-10 lg:p-10"
            data-reveal
          >
            <div>
              <p className="hud-label">More code</p>
              <h2 className="cond mt-3 text-[clamp(2rem,3.6vw,3.2rem)]">
                More code on GitHub.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-7 text-fog">
                Practice repositories and other experiments live on my GitHub
                account.
              </p>
            </div>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cut-btn is-solid w-full sm:w-auto"
            >
              <GithubIcon aria-hidden="true" />
              Visit GitHub
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
