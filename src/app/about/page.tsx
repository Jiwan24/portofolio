import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, GraduationCap, Target } from "lucide-react";
import { CertificatesSection } from "@/components/about/CertificatesSection";
import { SkillsGrid } from "@/components/about/SkillsGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { Contours } from "@/components/ui/Contours";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Rahmat Hidayat: an Informatics Engineering graduate focused on backend development with .NET, full-stack web applications, and a clear career goal.",
  path: "/about",
});

const glance = [
  { label: "Based in", value: profile.location },
  { label: "Primary focus", value: "Backend Development · .NET" },
  { label: "Availability", value: profile.availability },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="About me"
        title="About"
        description="I’m Rahmat Hidayat, a Software Developer who enjoys turning business rules into clean data models, dependable APIs, and interfaces people can use."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section
        className="section relative isolate overflow-clip"
        aria-labelledby="profile-heading"
      >
        <Contours variant="b" />

        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div
              className="relative mx-auto max-w-[420px] lg:mx-0"
              data-reveal
            >
              <span aria-hidden="true" className="portrait-back" />
              <div className="portrait-card about-portrait">
                <Image
                  src={profile.portrait}
                  alt="Portrait of Rahmat Hidayat"
                  width={946}
                  height={883}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 420px, calc(100vw - 64px)"
                  className="portrait-img"
                />
              </div>
            </div>

            <dl className="mt-8 grid gap-3">
              {glance.map((row, index) => (
                <div
                  key={row.label}
                  className="hud fact-row"
                  data-reveal
                  style={revealDelay(index + 1)}
                >
                  <dt className="hud-label">{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <p className="hud-label">Professional profile</p>
            <h2
              id="profile-heading"
              className="cond profile-heading mt-4"
              data-reveal
            >
              Curious about the whole stack, at home in the backend.
            </h2>

            <p
              className="mt-6 max-w-[40em] text-lg font-medium leading-8 text-ink sm:text-xl sm:leading-9"
              data-reveal
              style={revealDelay(1)}
            >
              {profile.aboutIntro}
            </p>
            <div className="about-prose mt-5">
              {profile.aboutBody.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-reveal
                  style={revealDelay(index + 2)}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="hud mt-8 flex gap-4 p-6"
              data-reveal
              style={revealDelay(3)}
            >
              <span className="icon-tile" aria-hidden="true">
                <Target />
              </span>
              <div>
                <h3 className="hud-label">Career goal</h3>
                <p className="mt-2 text-[15px] leading-7 text-ink-soft sm:text-base">
                  {profile.careerGoal}
                </p>
              </div>
            </div>

            <div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              data-reveal
              style={revealDelay(4)}
            >
              <a href={profile.cvUrl} download className="cut-btn is-solid">
                <Download aria-hidden="true" />
                Download CV
              </a>
              <Link href="/contact" className="cut-btn">
                Contact me
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="section tone-ink relative isolate scroll-mt-20 overflow-clip"
        aria-labelledby="about-skills-heading"
        data-reveal-style="scan"
      >
        <Contours variant="a" />

        <div className="wrap">
          <SectionHeader
            id="about-skills-heading"
            title="Skills"
            meta="Technical skills"
            sub="Tools I use in practice"
          />

          <p className="section-lead" data-reveal>
            These are the technologies I have worked with in projects. The list
            stays focused on tools I can actually use to build and ship
            software.
          </p>

          <SkillsGrid />
        </div>
      </section>

      <section
        className="section relative isolate overflow-clip border-t border-rule"
        aria-labelledby="education-heading"
      >
        <Contours variant="b" />

        <div className="wrap">
          <SectionHeader
            id="education-heading"
            title="Education"
            meta="Academic foundation"
            sub="Universitas Dipa Makassar"
          />

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h3
                className="cond text-[clamp(2rem,3.2vw,3rem)]"
                data-reveal
              >
                Formal foundation.
              </h3>
              <p
                className="mt-4 max-w-sm text-base leading-7 text-ink-soft"
                data-reveal
                style={revealDelay(1)}
              >
                Formal studies in Informatics Engineering gave me the base for
                everything I build today.
              </p>
            </div>

            <div className="lg:col-span-8">
              <article
                className="hud education-card"
                data-reveal
                style={revealDelay(1)}
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="icon-tile" aria-hidden="true">
                      <GraduationCap />
                    </span>
                    <div>
                      <h3 className="cond text-[clamp(1.7rem,2.8vw,2.4rem)]">
                        {education.institution}
                      </h3>
                      <p className="mt-2 text-[15px] text-ink-soft">
                        {education.program} · {education.location}
                      </p>
                    </div>
                  </div>

                  <span className="education-period">{education.period}</span>
                </div>

                <div className="mt-6 border-t border-rule pt-6">
                  <p className="hud-label">Degree</p>
                  <p className="mt-2 text-lg font-semibold text-ink">
                    {education.degree}
                  </p>
                  <p className="mt-3 text-[15px] leading-7 text-ink-soft">
                    {education.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-rule pt-6">
                  <p className="hud-label">Relevant coursework</p>
                  <ul className="tags mt-3">
                    {education.coursework.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <CertificatesSection />
    </main>
  );
}
