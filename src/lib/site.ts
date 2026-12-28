export const siteConfig = {
  name: "Rahmat Hidayat",
  title: "Rahmat Hidayat — Software Developer",
  description:
    "Portfolio of Rahmat Hidayat, a Software Developer focused on backend development with C#, ASP.NET Core, SQL Server, and modern web technologies.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/projects" },
    { label: "Certificates", href: "/#certificates" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
