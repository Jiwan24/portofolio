import { Contours } from "@/components/ui/Contours";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillsGrid } from "@/components/about/SkillsGrid";

export function SkillsOverview() {
  return (
    <section
      id="skills"
      className="section relative isolate overflow-clip"
      aria-labelledby="skills-heading"
      data-reveal-style="scan"
    >
      <Contours variant="a" />

      <div className="wrap">
        <SectionHeader
          id="skills-heading"
          title="Skills"
          meta="What I work with"
          sub="4 areas · Backend first"
        />

        <p
          className="mb-10 max-w-2xl text-base leading-7 text-ink-soft lg:mb-12"
          data-reveal
        >
          The languages, frameworks, and tools I use to design, build, and
          ship applications, grouped by where they fit in the stack.
        </p>

        <SkillsGrid />
      </div>
    </section>
  );
}
