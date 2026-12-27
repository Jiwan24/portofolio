import type { SkillCategory } from "@/types/skill";

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    number: "01",
    title: "Backend Development",
    description:
      "Building APIs, business logic, and data access with .NET and Laravel.",
    icon: "server",
    skills: [
      "C#",
      "ASP.NET Core",
      ".NET Framework",
      "Entity Framework Core",
      "LINQ",
      "RESTful API",
      "PHP",
      "Laravel",
    ],
  },
  {
    id: "frontend",
    number: "02",
    title: "Frontend Development",
    description:
      "Creating responsive interfaces that consume APIs and stay easy to maintain.",
    icon: "frontend",
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    id: "database",
    number: "03",
    title: "Database",
    description:
      "Designing schemas and writing queries that keep application data consistent.",
    icon: "database",
    skills: [
      "Microsoft SQL Server",
      "MySQL",
      "SQL",
      "Stored Procedures",
      "Database Design",
      "ERD",
      "Database Normalization",
      "Joins & Aggregations",
      "Indexing",
      "Query Optimization",
    ],
  },
  {
    id: "tools",
    number: "04",
    title: "AI, Cloud & Tools",
    description:
      "AI assistants, cloud platforms, and the everyday tools I use to build and ship applications.",
    icon: "tools",
    skills: [
      "GitHub Copilot",
      "Claude",
      "OpenAI",
      "Docker",
      "Azure",
      "Vercel",
      "Cloudflare",
      "GitHub Actions",
      "Git",
      "GitHub",
      "Postman",
      "Visual Studio",
      "VS Code",
    ],
  },
];

export const coreStack = [
  "C#",
  "ASP.NET Core",
  "Entity Framework Core",
  "SQL Server",
  "React.js",
  "Next.js",
];
