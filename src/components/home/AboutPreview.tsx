import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Contours } from "@/components/ui/Contours";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/data/profile";
import { revealDelay } from "@/lib/utils";

const quickFacts = [
  {
    label: "Focus",
    value: "Backend Development · .NET",
  },
  {
    label: "Education",
    value: "S.Kom., Universitas Dipa Makassar",
  },
  {
    label: "Career goal",
    value: "Junior .NET, Backend, or Full-Stack roles",
  },
  {
    label: "Based in",
    value: "Indonesia · Remote or on-site",
  },
];

export function AboutPreview() {
  return (
    <section
      className="section tone-ink relative isolate overflow-clip"
      aria-labelledby="about-heading"
    >
      <Contours variant="a" />

      <div className="wrap">
        <SectionHeader
          id="about-heading"
          title="About"
          meta="Who I am"
          sub="Software Developer · Indonesia"
        />

        <div className="about-grid">
          <div className="about-text">
            <p data-reveal>{profile.aboutIntro}</p>
            {profile.aboutBody.map((paragraph, index) => (
              <p key={paragraph} data-reveal style={revealDelay(index + 1)}>
                {paragraph}
              </p>
            ))}

            <Link
              href="/about"
              className="cut-btn about-link"
              data-reveal
              style={revealDelay(profile.aboutBody.length + 1)}
            >
              More about me
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <dl className="facts">
            {quickFacts.map((fact, index) => (
              <div
                key={fact.label}
                className="hud fact-card"
                data-reveal
                style={revealDelay(index + 1)}
              >
                <dt className="hud-label">{fact.label}</dt>
                <dd className="hud-title">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
