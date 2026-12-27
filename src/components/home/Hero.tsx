"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Code,
  Database,
  Mail,
  MapPin,
} from "lucide-react";
import { PortraitReveal, type PortraitLayer } from "@/components/home/PortraitReveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Contours } from "@/components/ui/Contours";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

const featured = projects.find((project) => project.featured) ?? projects[0];

const meta = [
  { icon: Code, text: `${profile.role} · Backend-focused` },
  { icon: Database, text: profile.focus },
  { icon: MapPin, text: `${profile.location} · Open to work` },
];

const socials = [
  {
    label: "GitHub profile",
    href: profile.githubUrl,
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn profile",
    href: profile.linkedinUrl,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "Send an email",
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
];

const stats = [
  { label: "Projects", value: String(projects.length).padStart(2, "0") },
  {
    label: "Skill areas",
    value: String(skillCategories.length).padStart(2, "0"),
  },
  { label: "Stacks", value: "02" },
];

export function Hero() {
  const [layer, setLayer] = useState<PortraitLayer>("aura");
  const [revealReady, setRevealReady] = useState(false);
  const interacted = useRef(false);
  const isAura = layer === "aura";

  // Start on the aura and sweep to the color photo on entry.
  useEffect(() => {
    if (interacted.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && !revealReady) return;
    const timer = window.setTimeout(
      () => {
        if (!interacted.current) setLayer("photo");
      },
      reduced ? 0 : 900,
    );
    return () => window.clearTimeout(timer);
  }, [revealReady]);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Contours variant="hero" />

      <div className="hero-intro">
        <h1 id="hero-title" className="hero-name">
          <span>Rahmat</span>
          <span>Hidayat</span>
        </h1>

        <ul className="hero-meta hero-meta-top">
          {meta.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.text}>
                <Icon aria-hidden="true" />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>

        <ul className="hero-meta hero-meta-bar" aria-label="Quick facts">
          {meta.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.text}>
                <Icon aria-hidden="true" />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>

        <p className="hero-desc">{profile.heroDescription}</p>

        <div className="hero-socials">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                {...(social.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-portrait">
          <PortraitReveal
            layer={layer}
            photoSrc={profile.portrait}
            auraSrc={profile.portraitAura}
            alt="Portrait of Rahmat Hidayat"
            onReady={() => setRevealReady(true)}
          />
        </div>
      </div>

      <aside className="hero-panels" aria-label="Profile highlights">
        <div className="hud">
          <span className="hud-label">Currently</span>
          <p className="hud-title">{profile.role}</p>
          <p className="hud-sub">Backend focus · Open to work</p>
        </div>

        <Link
          href={`/projects/${featured.slug}`}
          className="hud hud-link"
          aria-label={`Latest project: ${featured.title}`}
        >
          <span className="hud-label">Latest project</span>
          <p className="hud-title">{featured.title}</p>
          <svg
            aria-hidden="true"
            focusable="false"
            className="hud-spark"
            viewBox="0 0 196 30"
            preserveAspectRatio="none"
          >
            <polyline points="0,24 22,22 42,16 62,19 84,11 104,15 124,7 146,10 168,4 196,6" />
          </svg>
        </Link>

        <div className="hud">
          <span className="hud-label">At a glance</span>
          <dl className="hud-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>

      <div className="hero-bar">
        <button
          type="button"
          className="hero-switch"
          aria-pressed={isAura}
          onClick={() => {
            interacted.current = true;
            setLayer(isAura ? "photo" : "aura");
          }}
        >
          <span className="switch-icon" aria-hidden="true">
            <ArrowLeftRight />
          </span>
          <span>
            <span className="hero-switch-title">
              {isAura ? "Show photo" : "Show aura"}
            </span>
            <span className="hero-switch-sub">Switch portrait</span>
          </span>
        </button>

        <Link href="/projects" className="cut-btn is-solid hero-cta">
          View projects
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
