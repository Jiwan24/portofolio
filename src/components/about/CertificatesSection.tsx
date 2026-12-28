import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Contours } from "@/components/ui/Contours";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { certificates } from "@/data/certificates";
import { cn, revealDelay } from "@/lib/utils";

interface CertificatesSectionProps {
  id?: string;
  headingId?: string;
  className?: string;
}

export function CertificatesSection({
  id = "certificates",
  headingId = "certificates-heading",
  className,
}: CertificatesSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section relative isolate overflow-clip border-t border-rule",
        className,
      )}
      aria-labelledby={headingId}
      data-reveal-style="scan"
    >
      <Contours variant="a" />

      <div className="wrap">
        <SectionHeader
          id={headingId}
          title="Certificates"
          meta="Verified learning"
          sub="Professional development · Udemy"
        />

        <p className="section-lead" data-reveal>
          Courses I have completed to sharpen the stack I use every day, with a
          verifiable credential for each.
        </p>

        <div className="cert-grid">
          {certificates.map((certificate, index) => (
            <article
              key={certificate.credentialId}
              className="hud cert-card group"
              data-reveal
              style={revealDelay(index)}
            >
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${certificate.title} on ${certificate.issuer}`}
                className="cert-media burn block"
              >
                <Image
                  src={certificate.image}
                  alt={`${certificate.issuer} certificate of completion for ${certificate.title}, awarded to Rahmat Hidayat`}
                  width={certificate.imageWidth}
                  height={certificate.imageHeight}
                  sizes="(min-width: 1024px) 620px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 64px)"
                  className="cert-img"
                />
              </a>

              <div className="cert-body">
                <p className="hud-label">
                  {certificate.issuer} · Certificate of completion
                </p>
                <h3 className="cond cert-title">{certificate.title}</h3>
                <p className="cert-instructor">
                  Instructed by {certificate.instructor}
                </p>

                <dl className="cert-meta">
                  <div>
                    <dt className="hud-sub">Issued</dt>
                    <dd>{certificate.issued}</dd>
                  </div>
                  <div>
                    <dt className="hud-sub">Length</dt>
                    <dd>{certificate.length}</dd>
                  </div>
                </dl>

                <div className="cert-actions">
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cut-btn is-solid"
                  >
                    Verify credential
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>

                <p className="cert-id">
                  Credential ID · {certificate.credentialId}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
