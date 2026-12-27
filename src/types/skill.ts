export type SkillIcon = "server" | "frontend" | "database" | "tools";

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: SkillIcon;
  skills: string[];
}
