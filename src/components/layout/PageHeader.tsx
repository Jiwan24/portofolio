import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Contours } from "@/components/ui/Contours";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  crumbs?: Crumb[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-clip border-b border-rule bg-paper">
      <Contours variant="a" />

      <div className="wrap relative pb-12 pt-[104px] sm:pt-36 lg:pb-20 lg:pt-44">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
              {crumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-60"
                    />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-teal"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="hud-label">{eyebrow}</p>
            <h1 className="cond page-title mt-4">{title}</h1>
          </div>
          <p className="page-desc max-w-xl lg:col-span-4 lg:justify-self-end">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
