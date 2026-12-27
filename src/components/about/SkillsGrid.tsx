import {
  CloudCog,
  Database,
  MonitorSmartphone,
  Server,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import type { SkillIcon } from "@/types/skill";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn, revealDelay } from "@/lib/utils";

const icons: Record<SkillIcon, LucideIcon> = {
  server: Server,
  frontend: MonitorSmartphone,
  database: Database,
  tools: CloudCog,
};

export function SkillsGrid({ className }: { className?: string }) {
  return (
    <div className={cn("skills-grid", className)}>
      {skillCategories.map((category, index) => {
        const Icon = icons[category.icon];

        return (
          <section
            key={category.id}
            className="hud hud-hover skill-card flex h-full flex-col"
            data-reveal
            style={revealDelay(index)}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="hud-label">
                {category.number} / {category.title}
              </span>
              <Icon aria-hidden="true" className="skill-icon" />
            </div>

            <h3 className="cond skill-title">{category.title}</h3>
            <p className="skill-desc">{category.description}</p>

            <ul className="skill-tags" aria-label={`${category.title} skills`}>
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span aria-hidden="true" className="logo-mark">
                    <TechIcon skill={skill} />
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
