import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";
import { Contours } from "@/components/ui/Contours";
import { revealDelay } from "@/lib/utils";

const footerLinks = siteConfig.nav;

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    download: false,
  },
  {
    label: "GitHub",
    value: "github.com",
    href: profile.githubUrl,
    external: true,
    download: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com",
    href: profile.linkedinUrl,
    external: true,
    download: false,
  },
  {
    label: "Resume",
    value: "Curriculum Vitae (PDF)",
    href: profile.cvUrl,
    external: false,
    download: true,
  },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="tone-ink relative isolate overflow-clip bg-ink text-paper"
      data-reveal-style="scan"
    >
      <Contours variant="c" />

      <div className="wrap relative pb-[calc(24px+env(safe-area-inset-bottom))] pt-20 lg:pt-28">
        <section
          aria-labelledby="footer-cta"
          className="contact-grid border-b border-paper/15 pb-20 lg:pb-28"
        >
          <div data-reveal="wipe">
            <p className="hud-label">Next step</p>
            <h2 id="footer-cta" className="cond contact-title mt-4">
              <span className="block">Let&apos;s</span>
              <span className="block">work.</span>
            </h2>
            <p className="contact-sub" data-reveal style={revealDelay(1)}>
              {profile.availability}. Send a short note about the role or
              project, and I&apos;ll reply by email.
            </p>
            <div
              className="mt-7 flex flex-col gap-3 sm:flex-row"
              data-reveal
              style={revealDelay(2)}
            >
              <Link href="/contact" className="cut-btn is-solid">
                <Mail aria-hidden="true" />
                Send a message
              </Link>
              <a href={profile.cvUrl} download className="cut-btn">
                <Download aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>

          <div className="contact-list">
            {channels.map((channel, index) => (
              <a
                key={channel.label}
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...(channel.download ? { download: true } : {})}
                className="hud contact-link"
                data-reveal
                style={revealDelay(index)}
              >
                <span className="hud-label">{channel.label}</span>
                <span className="contact-value">{channel.value}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="contact-arrow"
                />
              </a>
            ))}
          </div>
        </section>

        <div className="footer-bar" data-reveal>
          <Link
            href="/"
            aria-label="Rahmat Hidayat — home"
            className="footer-brand cond"
          >
            Rahmat Hidayat
          </Link>

          <nav aria-label="Footer">
            <ul className="footer-nav">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="footer-note">
            © {year} {profile.name} · Built with Next.js, Tailwind CSS, and
            Resend
          </p>
        </div>
      </div>
    </footer>
  );
}
