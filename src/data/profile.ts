// Update these values with the real accounts before publishing.
export const profile = {
  name: "Rahmat Hidayat",
  role: "Software Developer",
  focus: "Backend Development · .NET",
  headline: "Building Software Solutions with Modern Technologies.",
  heroDescription:
    "I’m Rahmat Hidayat, a Software Developer focused on backend development with C#, ASP.NET Core, and SQL Server.",
  shortBio:
    "Informatics Engineering graduate from Universitas Dipa Makassar, focused on backend development with the .NET ecosystem and full-stack web applications.",
  aboutIntro:
    "I am an Informatics Engineering graduate from Universitas Dipa Makassar who enjoys the part of software development where business rules, data, and interfaces meet.",
  aboutBody: [
    "My main focus is backend development with the .NET ecosystem. I like designing databases, writing maintainable C# code, and shaping REST APIs that are predictable for the frontend to consume. Through project work, I have used ASP.NET Core Web API, Entity Framework Core, SQL Server, and React.js together.",
  ],
  careerGoal:
    "I am looking for an opportunity as a Junior .NET Developer, Backend Developer, or Full-Stack Developer where I can contribute to production software, learn from experienced engineers, and grow into a dependable backend engineer.",
  location: "Indonesia",
  availability: "Open to Junior .NET, Backend, and Full-Stack roles",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "rahmaatthdyt@gmail.com",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "https://github.com/Jiwan24",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
    "https://www.linkedin.com/in/rahmat-hidayat-83680230b",
  cvUrl: "/cv/Rahmat-Hidayat-CV.pdf",
  portrait: "/profile/rahmat-hidayat.webp",
  portraitAura: "/profile/rahmat-hidayat-aura.webp",
} as const;
