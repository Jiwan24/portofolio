import type { Metadata } from "next";
import { CertificatesSection } from "@/components/about/CertificatesSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { SkillsOverview } from "@/components/home/SkillsOverview";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.shortBio,
    url: siteConfig.url,
    email: `mailto:${profile.email}`,
    sameAs: [profile.githubUrl, profile.linkedinUrl],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
    knowsAbout: skillCategories.flatMap((category) => category.skills),
    hasCredential: certificates.map((certificate) => ({
      "@type": "EducationalOccupationalCredential",
      name: certificate.title,
      credentialCategory: "certificate",
      recognizedBy: {
        "@type": "Organization",
        name: certificate.issuer,
      },
      url: certificate.credentialUrl,
    })),
    subjectOf: projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.title,
      url: `${siteConfig.url}/projects/${project.slug}`,
    })),
  };

  return (
    <>
      <main id="main-content">
        <Hero />
        <AboutPreview />
        <SkillsOverview />
        <FeaturedProjects className="border-t border-rule" />
        <CertificatesSection />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
