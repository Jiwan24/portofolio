import { cn, revealDelay } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  meta: string;
  sub?: string;
  id?: string;
  className?: string;
}

export function SectionHeader({
  title,
  meta,
  sub,
  id,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("sec-head", className)} data-reveal="wipe">
      <h2 id={id} className="cond sec-title">
        {title}
      </h2>
      <div className="sec-meta" data-reveal style={revealDelay(1)}>
        <p className="hud-label">{meta}</p>
        {sub ? <p className="sec-sub">{sub}</p> : null}
      </div>
    </div>
  );
}
