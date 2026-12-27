import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Contours } from "@/components/ui/Contours";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Rahmat Hidayat about Junior .NET Developer, Backend Developer, and Full-Stack Developer opportunities.",
  path: "/contact",
});

const channels: Array<{
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}> = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <Mail aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com",
    href: profile.linkedinUrl,
    icon: <LinkedinIcon aria-hidden="true" />,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com",
    href: profile.githubUrl,
    icon: <GithubIcon aria-hidden="true" />,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Contact"
        title="Contact"
        description="Hiring for a .NET, backend, or full-stack role? Have a project that needs a dependable developer? Send a short note and I’ll reply by email."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section
        className="section relative isolate overflow-clip"
        aria-labelledby="contact-details-heading"
        data-reveal-style="scan"
      >
        <Contours variant="b" />

        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div data-reveal="wipe">
              <p className="hud-label">Contact details</p>
              <h2
                id="contact-details-heading"
                className="cond contact-page-title mt-4"
              >
                Open to conversations about the right role.
              </h2>
              <p
                className="mt-5 max-w-md text-base leading-7 text-ink-soft"
                data-reveal
                style={revealDelay(1)}
              >
                Reach out through the form, or use any of the channels below if
                that is easier for you.
              </p>
            </div>

            <div className="contact-channels mt-8">
              {channels.map((channel, index) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="hud contact-channel"
                  data-reveal
                  style={revealDelay(index)}
                >
                  <span className="icon-tile" aria-hidden="true">
                    {channel.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="hud-label">{channel.label}</span>
                    <span className="mt-1 block break-all text-[15px] font-medium leading-6 text-ink">
                      {channel.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="contact-channel-arrow"
                  />
                </a>
              ))}
            </div>

            <div
              className="hud mt-6 p-5"
              data-reveal
              style={revealDelay(3)}
            >
              <p className="flex items-center gap-3 text-sm font-semibold text-ink">
                <span aria-hidden="true" className="status-dot" />
                Open to new opportunities
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                {profile.availability}. Based in {profile.location}, open to
                remote and on-site work.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="hud contact-form-card"
              data-reveal
              style={revealDelay(1)}
            >
              <p className="hud-label">Message form</p>
              <h2 className="cond mt-3 text-[clamp(2rem,3.4vw,3rem)]">
                Send a message
              </h2>
              <p className="mt-3 max-w-lg text-[15px] leading-7 text-ink-soft">
                Fill in the form and I’ll get back to you at the email address
                you provide.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
